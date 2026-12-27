import type { NextFunction, Request, Response } from 'express';
import { env } from '../config/env.js';

export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({
    error: 'Not found',
    message: 'The requested API endpoint does not exist.',
  });
}

// Express recognizes error-handling middleware by its 4-parameter signature.
export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction): void {
  // Reference _next to satisfy TypeScript noUnusedParameters while keeping Express's 4-arg signature.
  void _next;

  if (err.message === 'Origin not allowed by CORS') {
    res.status(403).json({
      error: 'Forbidden',
      message: 'Origin is not permitted by CORS policy.',
    });
    return;
  }

  console.error('Unhandled server error:', err);

  res.status(500).json({
    error: 'Internal server error',
    message: env.NODE_ENV === 'production' ? 'Something went wrong on the server.' : err.message,
  });
}
