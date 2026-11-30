import assert from 'node:assert/strict';
import test from 'node:test';
import { Prisma } from '@prisma/client';
import express from 'express';
import request from 'supertest';
import { createApp } from '../src/app';
import { createRateLimiter } from '../src/middleware/rateLimiter';
import { createEnquiryService, type EnquiryRepository } from '../src/services/enquiry.service';
import { buildEnquiryNotificationEmail } from '../src/templates/enquiryNotification.template';
import { generateEnquiryReference } from '../src/utils/referenceGenerator';
import { escapeHtml, sanitizeMultiline, sanitizeSingleLine } from '../src/utils/sanitize';

function createInMemoryEnquiryDeps(options?: { failMail?: boolean }) {
  const records: Array<Record<string, unknown>> = [];
  const sentEmails: Array<Record<string, unknown>> = [];

  const repository: EnquiryRepository = {
    async create(data) {
      const record = {
        id: `enq_test_${records.length + 1}`,
        referenceNumber: data.referenceNumber,
        serviceInterest: data.serviceInterest,
        fullName: data.fullName,
        organization: data.organization,
        email: data.email,
        phone: data.phone,
        city: data.city,
        createdAt: new Date('2026-11-28T07:00:00.000Z'),
        emailNotificationSent: false,
      };
      records.push({ ...record, message: data.message, consentGiven: data.consentGiven });
      return record;
    },
    async markNotificationSent(id) {
      const target = records.find((item) => item.id === id);
      if (target) target.emailNotificationSent = true;
    },
  };

  const service = createEnquiryService({
    repository,
    async notifyAgency(payload) {
      if (options?.failMail) {
        return { sent: false, reason: 'SMTP_DELIVERY_FAILED' };
      }
      sentEmails.push(payload);
      return { sent: true };
    },
  });

  return { service, records, sentEmails };
}

test('sanitization and reference generator produce clean, safe values', () => {
  assert.equal(
    sanitizeSingleLine('  <b>Jane</b>   Doe\u0000 '),
    'Jane Doe'
  );
  assert.equal(
    sanitizeMultiline('Line 1<script>alert(1)</script>\r\n\r\n\r\n\r\nLine 2'),
    'Line 1alert(1)\n\nLine 2'
  );
  assert.equal(escapeHtml('<script>"test"</script>'), '&lt;script&gt;&quot;test&quot;&lt;/script&gt;');

  const ref = generateEnquiryReference(new Date('2026-11-28T00:00:00Z'));
  assert.match(ref, /^ENQ-20261128-[A-Z2-9]{6}$/);
});

test('email notification template escapes injected HTML safely', () => {
  const email = buildEnquiryNotificationEmail({
    agencyName: 'DNA Professional Investigation Agency',
    referenceNumber: 'ENQ-20261128-AB12CD',
    serviceInterest: 'Medical Claim Investigation',
    fullName: '<img src=x onerror=alert(1)>',
    organization: 'Test & Co.',
    email: 'user@example.com',
    phone: '+91 98000 00000',
    city: 'Mumbai',
    message: 'Need verification\nSecond line',
    submittedAtIso: '2026-11-28T07:00:00.000Z',
  });

  assert.ok(!email.html.includes('<img src=x'));
  assert.ok(email.html.includes('&lt;img src=x onerror=alert(1)&gt;'));
  assert.ok(email.html.includes('Need verification<br />Second line'));
});

test('POST /api/v1/enquiries stores sanitized enquiry, generates reference, and sends email', async () => {
  const { service, records, sentEmails } = createInMemoryEnquiryDeps();
  const app = createApp({ enquiryService: service });

  const response = await request(app)
    .post('/api/v1/enquiries')
    .send({
      serviceInterest: 'Medical Claim Investigation',
      fullName: '  <b>Rohan Sharma</b>  ',
      organization: 'Horizon Insurance Co.',
      email: 'ROHAN.SHARMA@HORIZON.EXAMPLE',
      phone: '+91 98200 12345',
      city: 'Bengaluru',
      message: 'Requesting scoping call for authorised hospital invoice verification.',
      consentGiven: true,
    });

  assert.equal(response.status, 201);
  assert.equal(response.body.success, true);
  assert.match(response.body.data.referenceNumber, /^ENQ-\d{8}-[A-Z2-9]{6}$/);
  assert.equal(response.body.data.notificationSent, true);
  assert.equal(records.length, 1);
  assert.equal(records[0]?.fullName, 'Rohan Sharma');
  assert.equal(records[0]?.email, 'rohan.sharma@horizon.example');
  assert.equal(sentEmails.length, 1);
  assert.ok(response.headers['x-content-type-options'] === 'nosniff');
});

test('POST /api/v1/enquiries still succeeds with notificationSent=false when SMTP fails', async () => {
  const { service, records } = createInMemoryEnquiryDeps({ failMail: true });
  const app = createApp({ enquiryService: service });

  const response = await request(app)
    .post('/api/v1/enquiries')
    .send({
      serviceInterest: 'Motor Claim Investigation',
      fullName: 'Meera Nair',
      organization: 'Shield TPA Services',
      email: 'meera@shieldtpa.example',
      phone: '+91 98111 22334',
      city: 'Chennai',
      message: 'Enquiring regarding motor spot verification scope in Chennai.',
      consentGiven: true,
    });

  assert.equal(response.status, 201);
  assert.equal(response.body.data.notificationSent, false);
  assert.equal(records.length, 1);
});

test('POST /api/v1/enquiries rejects invalid input and missing consent with 400 VALIDATION_ERROR', async () => {
  const { service } = createInMemoryEnquiryDeps();
  const app = createApp({ enquiryService: service });

  const response = await request(app)
    .post('/api/v1/enquiries')
    .send({
      serviceInterest: 'Medical Claim Investigation',
      fullName: 'A',
      organization: '',
      email: 'not-an-email',
      phone: '123',
      city: '',
      message: 'Too short',
      consentGiven: false,
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.equal(response.body.error.code, 'VALIDATION_ERROR');
  assert.ok(response.body.error.details.email);
  assert.ok(response.body.error.details.consentGiven);
});

test('POST /api/v1/enquiries rejects malformed JSON and oversized payloads cleanly', async () => {
  const { service } = createInMemoryEnquiryDeps();
  const app = createApp({ enquiryService: service });

  const malformed = await request(app)
    .post('/api/v1/enquiries')
    .set('Content-Type', 'application/json')
    .send('{"broken":');

  assert.equal(malformed.status, 400);
  assert.equal(malformed.body.error.code, 'INVALID_JSON');

  const oversized = await request(app)
    .post('/api/v1/enquiries')
    .send({
      serviceInterest: 'Document Verification',
      fullName: 'Test User',
      organization: 'Test Org',
      email: 'test@example.com',
      phone: '9876543210',
      city: 'Delhi',
      message: 'x'.repeat(120 * 1024),
      consentGiven: true,
    });

  assert.equal(oversized.status, 413);
  assert.equal(oversized.body.error.code, 'PAYLOAD_TOO_LARGE');
});

test('disallowed CORS origin and unknown routes return structured errors', async () => {
  const { service } = createInMemoryEnquiryDeps();
  const app = createApp({ enquiryService: service });

  const corsBlocked = await request(app)
    .get('/api/v1')
    .set('Origin', 'https://untrusted.example');

  assert.equal(corsBlocked.status, 403);
  assert.equal(corsBlocked.body.error.code, 'CORS_ORIGIN_DENIED');

  const notFound = await request(app).get('/api/v1/unknown-endpoint');
  assert.equal(notFound.status, 404);
  assert.equal(notFound.body.error.code, 'NOT_FOUND');
});

test('CORS preflight permits configured frontend origin and rejects GET on /api/v1/enquiries', async () => {
  const { service } = createInMemoryEnquiryDeps();
  const app = createApp({ enquiryService: service });

  const preflight = await request(app)
    .options('/api/v1/enquiries')
    .set('Origin', 'http://localhost:3000')
    .set('Access-Control-Request-Method', 'POST');

  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers['access-control-allow-origin'], 'http://localhost:3000');

  const getPrivateEnquiries = await request(app).get('/api/v1/enquiries');
  assert.equal(getPrivateEnquiries.status, 404);
});

test('POST /api/v1/enquiries returns 503 SERVICE_UNAVAILABLE when database cannot be reached', async () => {
  const failingRepository: EnquiryRepository = {
    async create() {
      throw new Prisma.PrismaClientInitializationError(
        'Can not reach database server',
        '6.19.3'
      );
    },
    async markNotificationSent() {},
  };

  const failingService = createEnquiryService({
    repository: failingRepository,
    async notifyAgency() {
      return { sent: false, reason: 'SKIPPED' };
    },
  });

  const app = createApp({ enquiryService: failingService });

  const response = await request(app)
    .post('/api/v1/enquiries')
    .send({
      serviceInterest: 'Medical Claim Investigation',
      fullName: 'Vikram Rao',
      organization: 'National Health TPA',
      email: 'vikram@nationaltpa.example',
      phone: '+91 98111 44556',
      city: 'Pune',
      message: 'Requesting scoping for authorised medical invoice verification.',
      consentGiven: true,
    });

  assert.equal(response.status, 503);
  assert.equal(response.body.success, false);
  assert.equal(response.body.error.code, 'SERVICE_UNAVAILABLE');
});

test('rate limiter returns 429 RATE_LIMIT_EXCEEDED after max requests', async () => {
  const limitedApp = express();
  limitedApp.use('/limited', createRateLimiter(2, 'Too many requests.'), (_req, res) => {
    res.status(200).json({ success: true });
  });

  const first = await request(limitedApp).get('/limited');
  const second = await request(limitedApp).get('/limited');
  const third = await request(limitedApp).get('/limited');

  assert.equal(first.status, 200);
  assert.equal(second.status, 200);
  assert.equal(third.status, 429);
  assert.equal(third.body.success, false);
  assert.equal(third.body.error.code, 'RATE_LIMIT_EXCEEDED');
});
