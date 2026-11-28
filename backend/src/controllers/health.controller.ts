import type { Request, Response } from 'express';
import { prisma } from '../config/prisma';
import { env } from '../config/env';

export async function getHealth(_req: Request, res: Response): Promise<void> {
  let databaseStatus: 'connected' | 'unreachable' = 'connected';

  try {
    await prisma.$queryRaw`SELECT 1`;
  } catch {
    databaseStatus = 'unreachable';
  }

  res.status(200).json({
    success: true,
    data: {
      service: 'dna-claim-investigation-api',
      status: 'ok',
      environment: env.NODE_ENV,
      database: databaseStatus,
      timestamp: new Date().toISOString(),
    },
  });
}
