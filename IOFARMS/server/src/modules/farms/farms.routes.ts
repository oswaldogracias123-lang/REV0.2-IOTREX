import { Router } from 'express';
import { z } from 'zod';
import { requireAuth } from '../../middleware/auth.js';
import { validateBody } from '../../middleware/validate.js';
import { sendError, sendSuccess } from '../../middleware/response.js';
import { createUserSupabaseClient } from '../../lib/supabase.js';

export const farmsRouter = Router();

const createFarmSchema = z.object({
  name: z.string().min(2).max(120),
  description: z.string().max(500).optional().default(''),
  country: z.string().min(2).max(80).default('India'),
  state: z.string().max(80).optional().default(''),
  district: z.string().max(80).optional().default(''),
  farm_type: z.string().max(80).optional().default('Mixed Farming'),
  ownership_info: z.string().max(120).optional().default(''),
  area_unit: z.enum(['acres', 'hectares']).optional().default('acres'),
});

const updateFarmSchema = createFarmSchema.partial().extend({
  status: z.enum(['active', 'archived']).optional(),
});

const lngLatSchema = z.tuple([
  z.number().min(-180).max(180),
  z.number().min(-90).max(90),
]);

const polygonSchema = z.object({
  type: z.literal('Polygon'),
  coordinates: z
    .array(z.array(lngLatSchema).min(4, 'Closed GeoJSON polygon ring requires at least 4 coordinates'))
    .min(1),
});

const putBoundarySchema = z.object({
  geometry: polygonSchema,
  area_sqm: z.number().positive(),
  perimeter_m: z.number().nonnegative().optional().default(0),
  change_reason: z.string().max(250).optional().default('Boundary update'),
});

const createSectionSchema = z.object({
  name: z.string().min(1).max(120),
  color_hex: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional().default('#15803d'),
  geometry: polygonSchema,
  area_sqm: z.number().positive(),
});

farmsRouter.get('/farms', requireAuth, async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');

  const { data, error } = await sb
    .from('farms')
    .select('*')
    .is('deleted_at', null)
    .order('created_at', { ascending: false });

  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data ?? []);
});

farmsRouter.post('/farms', requireAuth, validateBody(createFarmSchema), async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');

  const { data, error } = await sb
    .from('farms')
    .insert({ ...req.body, owner_user_id: req.user!.id })
    .select('*')
    .single();

  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data, 201);
});

farmsRouter.get('/farms/:farmId', requireAuth, async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');

  const { data, error } = await sb
    .from('farms')
    .select('*')
    .eq('id', req.params.farmId)
    .is('deleted_at', null)
    .maybeSingle();

  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  if (!data) return sendError(req, res, 404, 'FARM_NOT_FOUND', 'Farm not found.');
  return sendSuccess(req, res, data);
});

farmsRouter.patch('/farms/:farmId', requireAuth, validateBody(updateFarmSchema), async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');

  const { data, error } = await sb
    .from('farms')
    .update(req.body)
    .eq('id', req.params.farmId)
    .select('*')
    .maybeSingle();

  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  if (!data) return sendError(req, res, 404, 'FARM_NOT_FOUND', 'Farm not found.');
  return sendSuccess(req, res, data);
});

farmsRouter.delete('/farms/:farmId', requireAuth, async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');

  // Soft delete preserves historical audit evidence
  const { data, error } = await sb
    .from('farms')
    .update({ deleted_at: new Date().toISOString(), status: 'archived' })
    .eq('id', req.params.farmId)
    .select('id, deleted_at')
    .maybeSingle();

  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  if (!data) return sendError(req, res, 404, 'FARM_NOT_FOUND', 'Farm not found.');
  return sendSuccess(req, res, data);
});

farmsRouter.get('/farms/:farmId/boundary/history', requireAuth, async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');

  const { data, error } = await sb
    .from('farm_boundary_versions')
    .select('*')
    .eq('farm_id', req.params.farmId)
    .order('version_no', { ascending: false });

  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data ?? []);
});

farmsRouter.put('/farms/:farmId/boundary', requireAuth, validateBody(putBoundarySchema), async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');

  const { data: latest } = await sb
    .from('farm_boundary_versions')
    .select('version_no')
    .eq('farm_id', req.params.farmId)
    .order('version_no', { ascending: false })
    .limit(1)
    .maybeSingle();

  const nextVersion = (latest?.version_no ?? 0) + 1;
  const { data: created, error } = await sb
    .from('farm_boundary_versions')
    .insert({
      farm_id: req.params.farmId,
      version_no: nextVersion,
      geom: req.body.geometry,
      area_sqm: req.body.area_sqm,
      perimeter_m: req.body.perimeter_m,
      changed_by: req.user!.id,
      change_reason: req.body.change_reason,
    })
    .select('*')
    .single();

  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);

  await sb
    .from('farm_boundaries')
    .upsert(
      {
        farm_id: req.params.farmId,
        current_version_id: created.id,
        geom: req.body.geometry,
        area_sqm: req.body.area_sqm,
      },
      { onConflict: 'farm_id' }
    );

  return sendSuccess(req, res, created, 201);
});

farmsRouter.get('/farms/:farmId/sections', requireAuth, async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');

  const { data, error } = await sb
    .from('farm_sections')
    .select('*')
    .eq('farm_id', req.params.farmId)
    .is('deleted_at', null)
    .order('created_at', { ascending: true });

  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data ?? []);
});

farmsRouter.post('/farms/:farmId/sections', requireAuth, validateBody(createSectionSchema), async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');

  const { data, error } = await sb
    .from('farm_sections')
    .insert({
      farm_id: req.params.farmId,
      name: req.body.name,
      color_hex: req.body.color_hex,
      geom: req.body.geometry,
      area_sqm: req.body.area_sqm,
    })
    .select('*')
    .single();

  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data, 201);
});
