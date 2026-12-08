import { Router } from 'express';
import { z } from 'zod';
import { requireAuth } from '../../middleware/auth.js';
import { validateBody } from '../../middleware/validate.js';
import { sendError, sendSuccess } from '../../middleware/response.js';
import { createUserSupabaseClient } from '../../lib/supabase.js';

export const operationsRouter = Router();

const createCropCycleSchema = z.object({
  section_id: z.string().uuid(),
  crop_name: z.string().min(2).max(100),
  variety_name: z.string().max(100).optional().default(''),
  season: z.string().max(60).optional().default(''),
  sowing_date: z.string().min(8),
  expected_harvest_date: z.string().optional(),
  irrigation_method: z.string().max(80).optional().default(''),
  previous_crop_name: z.string().max(100).optional(),
});

const createActivitySchema = z.object({
  section_id: z.string().uuid().optional(),
  activity_type: z.string().min(2).max(60),
  activity_date: z.string().min(8),
  title: z.string().min(2).max(160),
  description: z.string().max(1000).optional().default(''),
  quantity: z.number().nonnegative().optional(),
  unit: z.string().max(30).optional(),
  cost_amount: z.number().nonnegative().optional().default(0),
  currency: z.string().min(3).max(6).default('INR'),
});

const createIrrigationSchema = z.object({
  section_id: z.string().uuid().optional(),
  irrigation_date: z.string().min(8),
  method: z.string().min(2).max(60),
  duration_minutes: z.number().nonnegative().optional().default(0),
  water_volume_liters: z.number().nonnegative().optional().default(0),
  status: z.enum(['scheduled', 'completed', 'missed']).default('completed'),
  source_type: z.enum(['manual', 'iogreen']).default('manual'),
  notes: z.string().max(500).optional().default(''),
});

const createExpenseSchema = z.object({
  section_id: z.string().uuid().optional(),
  expense_date: z.string().min(8),
  category: z.string().min(2).max(60),
  amount: z.number().nonnegative(),
  currency: z.string().min(3).max(6).default('INR'),
  vendor: z.string().max(120).optional().default(''),
  payment_method: z.string().max(40).optional().default('UPI'),
  notes: z.string().max(500).optional().default(''),
});

const createHarvestSchema = z.object({
  section_id: z.string().uuid().optional(),
  crop_name: z.string().min(2).max(100),
  harvest_date: z.string().min(8),
  quantity: z.number().positive(),
  unit: z.string().min(1).max(30).default('kg'),
  quality_grade: z.string().max(40).optional().default('A'),
  notes: z.string().max(500).optional().default(''),
});

const createSaleSchema = z.object({
  harvest_id: z.string().uuid().optional(),
  sale_date: z.string().min(8),
  buyer_name: z.string().min(2).max(120),
  quantity_sold: z.number().positive(),
  unit: z.string().min(1).max(30).default('kg'),
  price_per_unit: z.number().nonnegative(),
  total_revenue: z.number().nonnegative(),
  currency: z.string().min(3).max(6).default('INR'),
});

const createInspectionSchema = z.object({
  section_id: z.string().uuid().optional(),
  affected_area_id: z.string().uuid().optional(),
  inspection_date: z.string().min(8),
  inspector_notes: z.string().min(2).max(2000),
  confirmed_status: z.enum(['confirmed_issue', 'false_positive', 'resolved', 'monitoring']).default('monitoring'),
  offline_client_id: z.string().max(80).optional(),
});

// Crops
operationsRouter.get('/farms/:farmId/crops', requireAuth, async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');
  const { data, error } = await sb.from('crop_cycles').select('*').eq('farm_id', req.params.farmId).order('sowing_date', { ascending: false });
  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data ?? []);
});

operationsRouter.post('/farms/:farmId/crop-cycles', requireAuth, validateBody(createCropCycleSchema), async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');
  const { data, error } = await sb.from('crop_cycles').insert({ ...req.body, farm_id: req.params.farmId }).select('*').single();
  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data, 201);
});

// Activities
operationsRouter.get('/farms/:farmId/activities', requireAuth, async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');
  const { data, error } = await sb.from('farm_activities').select('*').eq('farm_id', req.params.farmId).order('activity_date', { ascending: false });
  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data ?? []);
});

operationsRouter.post('/farms/:farmId/activities', requireAuth, validateBody(createActivitySchema), async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');
  const { data, error } = await sb.from('farm_activities').insert({ ...req.body, farm_id: req.params.farmId }).select('*').single();
  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data, 201);
});

// Irrigation
operationsRouter.get('/farms/:farmId/irrigation', requireAuth, async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');
  const { data, error } = await sb.from('irrigation_records').select('*').eq('farm_id', req.params.farmId).order('irrigation_date', { ascending: false });
  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data ?? []);
});

operationsRouter.post('/farms/:farmId/irrigation', requireAuth, validateBody(createIrrigationSchema), async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');
  const { data, error } = await sb.from('irrigation_records').insert({ ...req.body, farm_id: req.params.farmId }).select('*').single();
  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data, 201);
});

// Expenses
operationsRouter.get('/farms/:farmId/expenses', requireAuth, async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');
  const { data, error } = await sb.from('expenses').select('*').eq('farm_id', req.params.farmId).order('expense_date', { ascending: false });
  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data ?? []);
});

operationsRouter.post('/farms/:farmId/expenses', requireAuth, validateBody(createExpenseSchema), async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');
  const { data, error } = await sb.from('expenses').insert({ ...req.body, farm_id: req.params.farmId }).select('*').single();
  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data, 201);
});

// Harvests & Sales
operationsRouter.get('/farms/:farmId/harvests', requireAuth, async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');
  const { data, error } = await sb.from('harvest_records').select('*').eq('farm_id', req.params.farmId).order('harvest_date', { ascending: false });
  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data ?? []);
});

operationsRouter.post('/farms/:farmId/harvests', requireAuth, validateBody(createHarvestSchema), async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');
  const { data, error } = await sb.from('harvest_records').insert({ ...req.body, farm_id: req.params.farmId }).select('*').single();
  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data, 201);
});

operationsRouter.get('/farms/:farmId/sales', requireAuth, async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');
  const { data, error } = await sb.from('sales_records').select('*').eq('farm_id', req.params.farmId).order('sale_date', { ascending: false });
  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data ?? []);
});

operationsRouter.post('/farms/:farmId/sales', requireAuth, validateBody(createSaleSchema), async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');
  const { data, error } = await sb.from('sales_records').insert({ ...req.body, farm_id: req.params.farmId }).select('*').single();
  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data, 201);
});

// Field Inspections (supports offline sync queue)
operationsRouter.get('/farms/:farmId/inspections', requireAuth, async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');
  const { data, error } = await sb.from('inspections').select('*').eq('farm_id', req.params.farmId).order('inspection_date', { ascending: false });
  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data ?? []);
});

operationsRouter.post('/farms/:farmId/inspections', requireAuth, validateBody(createInspectionSchema), async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');
  const { data, error } = await sb
    .from('inspections')
    .insert({ ...req.body, farm_id: req.params.farmId, inspector_user_id: req.user!.id })
    .select('*')
    .single();
  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data, 201);
});

// History & Notifications
operationsRouter.get('/farms/:farmId/history', requireAuth, async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');
  const { data, error } = await sb.from('farm_history').select('*').eq('farm_id', req.params.farmId).order('occurred_at', { ascending: false }).limit(100);
  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data ?? []);
});

operationsRouter.get('/notifications', requireAuth, async (req, res) => {
  const sb = createUserSupabaseClient(req.user!.accessToken);
  if (!sb) return sendError(req, res, 503, 'SUPABASE_NOT_CONFIGURED', 'Database not configured.');
  const { data, error } = await sb.from('notifications').select('*').eq('user_id', req.user!.id).order('created_at', { ascending: false }).limit(50);
  if (error) return sendError(req, res, 500, 'DB_ERROR', error.message);
  return sendSuccess(req, res, data ?? []);
});
