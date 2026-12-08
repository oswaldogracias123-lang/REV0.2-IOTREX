import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { allowedOrigins } from './config/env.js';
import { attachRequestId, sendError } from './middleware/response.js';
import { healthRouter } from './modules/health/health.routes.js';
import { meRouter } from './modules/me/me.routes.js';
import { farmsRouter } from './modules/farms/farms.routes.js';
import { operationsRouter } from './modules/operations/operations.routes.js';
import { iogreenRouter } from './modules/iogreen/iogreen.routes.js';
import { intelligenceRouter } from './modules/intelligence/intelligence.routes.js';
import { correctionsRouter } from './modules/corrections/corrections.routes.js';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: (origin, cb) => {
        if (!origin || allowedOrigins.includes(origin)) {
          return cb(null, true);
        }
        return cb(new Error('Origin not allowed by IOFARMS CORS policy'));
      },
      credentials: true,
    })
  );
  app.use(express.json({ limit: '2mb' }));
  app.use(attachRequestId);

  // Versioned /api/v1 routes
  app.use('/api/v1', healthRouter);
  app.use('/api/v1', meRouter);
  app.use('/api/v1', farmsRouter);
  app.use('/api/v1', operationsRouter);
  app.use('/api/v1', iogreenRouter);
  app.use('/api/v1', intelligenceRouter);
  app.use('/api/v1', correctionsRouter);

  // 404 Handler
  app.use((req, res) => {
    return sendError(req, res, 404, 'NOT_FOUND', `Endpoint ${req.method} ${req.path} not found.`);
  });

  // Global Error Handler
  app.use((err: Error, req: express.Request, res: express.Response, _next: express.NextFunction) => {
    return sendError(req, res, 500, 'INTERNAL_ERROR', err.message || 'Unexpected server error.');
  });

  return app;
}
