import { Router } from 'express';
import { z } from 'zod';
import { requireAuth } from '../../middleware/auth.js';
import { validateBody } from '../../middleware/validate.js';
import { sendError, sendSuccess } from '../../middleware/response.js';
import { createUserSupabaseClient } from '../../lib/supabase.js';

export const meRouter = Router();

const updateProfileSchema = z.object({
  full_name: z.string().min(2).max(120).optional(),
  phone: z.string().max(32).optional(),
  country: z.string().min(2).max(80).optional(),
  state: z.string().max(80).optional(),
  district: z.string().max(80).optional(),
  onboarding_step: z.number().int().min(1).max(9).optional(),
});

const updatePreferencesSchema = z.object({
  language: z.string().min(2).max(10).optional(),
  timezone: z.string().min(2).max(64).optional(),
  area_unit: z.enum(['acres', 'hectares']).optional(),
  temp_unit: z.enum(['C', 'F']).optional(),
  currency: z.string().min(3).max(6).optional(),
  default_farm_id: z.string().uuid().nullable().optional(),
  dashboard_layout: z.record(z.unknown()).optional(),
});

meRouter.get('/me', requireAuth, async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');

  const { data: profile, error } = await sb
    .from('farmer_profiles')
    .select('*')
    .eq('user_id', req.user!.id)
    .maybeSingle();

  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, {
    id: req.user!.id,
    email: req.user!.email,
    profile: profile ?? null,
  });
});

meRouter.patch('/me', requireAuth, validateBody(updateProfileSchema), async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');

  const { data, error } = await sb
    .from('farmer_profiles')
    .upsert({ user_id: req.user!.id, ...req.body }, { onConflict: 'user_id' })
    .select('*')
    .single();

  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data);
});

meRouter.get('/me/preferences', requireAuth, async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');

  const { data, error } = await sb
    .from('user_preferences')
    .select('*')
    .eq('user_id', req.user!.id)
    .maybeSingle();

  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data ?? null);
});

meRouter.patch('/me/preferences', requireAuth, validateBody(updatePreferencesSchema), async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');

  const { data, error } = await sb
    .from('user_preferences')
    .upsert({ user_id: req.user!.id, ...req.body }, { onConflict: 'user_id' })
    .select('*')
    .single();

  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data);
});
