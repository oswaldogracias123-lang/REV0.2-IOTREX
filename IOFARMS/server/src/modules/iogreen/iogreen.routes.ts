import { Router } from 'express';
import { z } from 'zod';
import { requireAuth } from '../../middleware/auth.js';
import { validateBody } from '../../middleware/validate.js';
import { sendError, sendSuccess } from '../../middleware/response.js';
import { createUserSupabaseClient } from '../../lib/supabase.js';
import { env } from '../../config/env.js';

export const iogreenRouter = Router();

const connectSchema = z.object({
  external_tenant_id: z.string().min(2).max(120),
  permissions_scope: z
    .array(z.enum(['soil_moisture:read', 'weather_station:read', 'irrigation_status:read', 'sensor_locations:read']))
    .min(1)
    .default(['soil_moisture:read', 'irrigation_status:read', 'sensor_locations:read']),
});

const relocateSensorSchema = z.object({
  section_id: z.string().uuid().nullable().optional(),
  longitude: z.number().min(-180).max(180),
  latitude: z.number().min(-90).max(90),
  reason: z.string().min(2).max(240).default('Physical sensor relocation'),
});

/**
 * Scenario A / B status check.
 * IOFARMS functions 100% standalone (Scenario A) when no connected_services row exists.
 */
iogreenRouter.get('/farms/:farmId/iogreen/status', requireAuth, async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');

  const { data: svc, error } = await sb
    .from('connected_services')
    .select('*')
    .eq('farm_id', req.params.farmId)
    .eq('service_name', 'iogreen')
    .maybeSingle();

  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);

  const connected = Boolean(svc && svc.status === 'connected');
  return sendSuccess(req, res, {
    scenario: connected ? 'B_CONNECTED' : 'A_STANDALONE',
    adapter_enabled_on_server: Boolean(env.IOGREEN_API_URL),
    read_only: true,
    control_endpoints_exposed: false,
    connection: svc ?? null,
    freshness_status: connected ? 'UPDATED' : 'NOT_CONNECTED',
  });
});

iogreenRouter.post('/farms/:farmId/iogreen/connect', requireAuth, validateBody(connectSchema), async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');

  const { data, error } = await sb
    .from('connected_services')
    .upsert(
      {
        farm_id: req.params.farmId,
        service_name: 'iogreen',
        status: 'connected',
        external_tenant_id: req.body.external_tenant_id,
        permissions_scope: req.body.permissions_scope,
        connected_at: new Date().toISOString(),
        disconnected_at: null,
      },
      { onConflict: 'farm_id,service_name' }
    )
    .select('*')
    .single();

  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, { scenario: 'B_CONNECTED', connection: data }, 201);
});

iogreenRouter.post('/farms/:farmId/iogreen/disconnect', requireAuth, async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');

  const { data, error } = await sb
    .from('connected_services')
    .update({ status: 'disconnected', disconnected_at: new Date().toISOString() })
    .eq('farm_id', req.params.farmId)
    .eq('service_name', 'iogreen')
    .select('*')
    .maybeSingle();

  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, {
    scenario: 'A_STANDALONE',
    connection: data ?? null,
    note: 'Historical sensor readings and sensor_location_history are preserved.',
  });
});

iogreenRouter.get('/farms/:farmId/iogreen/sensors', requireAuth, async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');

  const { data, error } = await sb
    .from('sensor_devices')
    .select('*, sensor_location_history(*)')
    .eq('farm_id', req.params.farmId)
    .order('created_at', { ascending: false });

  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, {
    read_only: true,
    sensors: data ?? [],
  });
});

/**
 * Non-destructive sensor relocation: closes prior location record and inserts a new history row.
 */
iogreenRouter.post(
  '/farms/:farmId/iogreen/sensors/:sensorId/relocate',
  requireAuth,
  validateBody(relocateSensorSchema),
  async (req, res) => {
    const sb = createUserSupabaseClient(req.user!.accessToken);
    if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');

    const now = new Date().toISOString();
    const pointGeoJson = {
      type: 'Point',
      coordinates: [req.body.longitude, req.body.latitude],
    };

    await sb
      .from('sensor_location_history')
      .update({ valid_to: now })
      .eq('sensor_device_id', req.params.sensorId)
      .is('valid_to', null);

    const { data, error } = await sb
      .from('sensor_location_history')
      .insert({
        farm_id: req.params.farmId,
        sensor_device_id: req.params.sensorId,
        section_id: req.body.section_id ?? null,
        location_geom: pointGeoJson,
        valid_from: now,
        change_reason: req.body.reason,
      })
      .select('*')
      .single();

    if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
    return sendSuccess(req, res, data, 201);
  }
);
