import { prisma } from '../config/prisma';

export async function listPublishedServices() {
  return prisma.investigationService.findMany({
    where: { isPublished: true },
    orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
    select: {
      id: true,
      slug: true,
      title: true,
      summary: true,
      category: true,
      highlights: true,
    },
  });
}

export async function getPublishedServiceBySlug(slug: string) {
  return prisma.investigationService.findFirst({
    where: { slug, isPublished: true },
    select: {
      id: true,
      slug: true,
      title: true,
      summary: true,
      description: true,
      category: true,
      highlights: true,
    },
  });
}

export async function listPublishedCaseStudies() {
  return prisma.caseStudy.findMany({
    where: { isPublished: true },
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      slug: true,
      title: true,
      sector: true,
      challenge: true,
      approach: true,
      outcome: true,
    },
  });
}

export async function listPublishedFaqs() {
  return prisma.faq.findMany({
    where: { isPublished: true },
    orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
    select: {
      id: true,
      question: true,
      answer: true,
      category: true,
    },
  });
}
