# Public REST API Documentation (`v1`)

Base URL (local development): `http://localhost:5000/api/v1`

This API exclusively serves the **public-facing Claim Investigation Agency website**. It does not expose admin panels, user accounts, CRM endpoints, or case management portals.

---

## Security & Transport Controls

- **HTTP Security Headers**: Configured via `helmet` (`noSniff`, strict CSP `default-src 'none'`, `referrer-policy: no-referrer`).
- **CORS Allowlist**: Restricted to origins listed in `CORS_ORIGIN` (comma-separated). Disallowed origins receive `403 CORS_ORIGIN_DENIED`.
- **Payload Size Limits**: JSON and URL-encoded bodies are capped at `REQUEST_BODY_LIMIT` (default `100kb`). Exceeding this returns `413 PAYLOAD_TOO_LARGE`.
- **Rate Limiting**:
  - Global `/api/v1/*`: `RATE_LIMIT_MAX` requests per `RATE_LIMIT_WINDOW_MS` (default `100` requests / `15 minutes`).
  - `POST /api/v1/enquiries`: `ENQUIRY_RATE_LIMIT_MAX` requests per window (default `10` requests / `15 minutes`).
  - Exceeding limits returns `429 RATE_LIMIT_EXCEEDED`.
- **Input Sanitization**: All string fields strip control characters and HTML tags, normalize whitespace, and escape HTML entities prior to email template rendering.

---

## Endpoints

### 1. Submit Business Enquiry

`POST /api/v1/enquiries`

Validates and sanitizes the public enquiry payload, stores it in PostgreSQL (`enquiries` table), generates a unique reference number (`ENQ-YYYYMMDD-XXXXXX`), and dispatches an email notification to `AGENCY_NOTIFICATION_EMAIL` when SMTP is configured.

#### Request Body (`application/json`)

| Field | Type | Required | Constraints |
| --- | --- | --- | --- |
| `serviceInterest` | `string` | Yes | `2–120` chars |
| `fullName` | `string` | Yes | `2–120` chars |
| `organization` | `string` | Yes | `2–150` chars |
| `email` | `string` | Yes | Valid email, max `180` chars |
| `phone` | `string` | Yes | `7–30` chars (`+`, digits, spaces, `()`, `-`, `.`) |
| `city` | `string` | Yes | `2–120` chars |
| `message` | `string` | Yes | `15–2500` chars |
| `consentGiven` | `boolean` | Yes | Must be `true` |

#### Success Response (`201 Created`)

```json
{
  "success": true,
  "message": "Your confidential enquiry has been received.",
  "data": {
    "id": "cm3abc123xyz",
    "referenceNumber": "ENQ-20261128-K7P4M9",
    "serviceInterest": "Medical Claim Investigation",
    "createdAt": "2026-11-28T07:10:00.000Z",
    "notificationSent": true
  }
}
```

#### Validation Error Response (`400 Bad Request`)

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request payload.",
    "details": {
      "email": ["Please provide a valid work email address."],
      "consentGiven": ["Privacy and confidentiality consent is required."]
    }
  }
}
```

#### Example cURL

```bash
curl -X POST http://localhost:5000/api/v1/enquiries \
  -H "Content-Type: application/json" \
  -d '{
    "serviceInterest": "Medical Claim Investigation",
    "fullName": "Aarav Mehta",
    "organization": "Apex General Insurance",
    "email": "claims@apexinsurance.example",
    "phone": "+91 98200 12345",
    "city": "Mumbai",
    "message": "Requesting scoping call for authorised hospital billing verification.",
    "consentGiven": true
  }'
```

---

### 2. Health Check

`GET /api/v1/health`

Returns API liveness and PostgreSQL connectivity status (`connected` or `unreachable`).

---

### 3. Public Catalog Endpoints

- `GET /api/v1/public/services` — Lists published investigation services.
- `GET /api/v1/public/services/:slug` — Fetches details for a published service.
- `GET /api/v1/public/faqs` — Lists published FAQs.
