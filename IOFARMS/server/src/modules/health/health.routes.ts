import { Router } from 'express';
import { env, isSupabaseConfigured } from '../../config/env.js';
import { sendSuccess } from '../../middleware/response.js';

export const healthRouter = Router();

healthRouter.get('/health', (req, res) => {
  return sendSuccess(req, res, {
    service: 'iofarms-api',
    version: 'v1',
    status: 'ok',
    environment: env.NODE_ENV,
    integrations: {
      supabase: isSupabaseConfigured ? 'configured' : 'unconfigured',
      redis: env.REDIS_URL ? 'configured' : 'unconfigured',
      ai_worker: env.AI_WORKER_URL ? 'configured' : 'unconfigured',
      iogreen: env.IOGREEN_API_URL ? 'configured' : 'optional_unconfigured',
    },
  });
});
