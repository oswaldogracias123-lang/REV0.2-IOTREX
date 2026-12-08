import type { NextFunction, Request, Response } from 'express';
import type { ZodSchema } from 'zod';
import { sendError } from './response.js';

export function validateBody<T>(schema: ZodSchema<T>) {
  return (req: Request, res: Response, next: NextFunction) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      return sendError(
        req,
        res,
        400,
        'VALIDATION_ERROR',
        'Request body failed schema validation.',
        parsed.error.issues.map((i) => ({ path: i.path.join('.'), message: i.message }))
      );
    }
    req.body = parsed.data;
    return next();
  };
}
