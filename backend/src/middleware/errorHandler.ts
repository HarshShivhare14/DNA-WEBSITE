import { Prisma } from '@prisma/client';
import type { NextFunction, Request, Response } from 'express';

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly details?: unknown;

  constructor(statusCode: number, code: string, message: string, details?: unknown) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: `Route ${req.method} ${req.originalUrl} not found`,
    },
  });
}

function isBodyParserSyntaxError(err: unknown): err is SyntaxError & { status?: number } {
  return err instanceof SyntaxError && 'status' in err && (err as { status?: number }).status === 400;
}

function isPayloadTooLargeError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const record = err as { type?: string; status?: number; statusCode?: number };
  return (
    record.type === 'entity.too.large' || record.status === 413 || record.statusCode === 413
  );
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      error: {
        code: err.code,
        message: err.message,
        ...(err.details !== undefined ? { details: err.details } : {}),
      },
    });
    return;
  }

  if (isPayloadTooLargeError(err)) {
    res.status(413).json({
      success: false,
      error: {
        code: 'PAYLOAD_TOO_LARGE',
        message: 'Request payload exceeds the maximum allowed size.',
      },
    });
    return;
  }

  if (isBodyParserSyntaxError(err)) {
    res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_JSON',
        message: 'Request body contains malformed JSON.',
      },
    });
    return;
  }

  if (err instanceof Prisma.PrismaClientInitializationError) {
    console.error('Database initialization error:', err.message);
    res.status(503).json({
      success: false,
      error: {
        code: 'SERVICE_UNAVAILABLE',
        message: 'Enquiry storage service is temporarily unavailable. Please try again later.',
      },
    });
    return;
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    console.error(`Database request error [${err.code}]:`, err.message);
    res.status(500).json({
      success: false,
      error: {
        code: 'DATABASE_ERROR',
        message: 'Unable to record your enquiry right now. Please try again later.',
      },
    });
    return;
  }

  console.error('Unhandled API error:', err instanceof Error ? err.message : err);
  res.status(500).json({
    success: false,
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected error occurred.',
    },
  });
}
