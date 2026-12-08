import { apiRequest } from '@/lib/apiClient';

const OFFLINE_QUEUE_KEY = 'iofarms_offline_inspections_v1';

export interface OfflineInspectionItem {
  offline_client_id: string;
  farm_id: string;
  section_id?: string;
  inspection_date: string;
  inspector_notes: string;
  confirmed_status: 'confirmed_issue' | 'false_positive' | 'resolved' | 'monitoring';
  queued_at: string;
}

export function getQueuedInspections(): OfflineInspectionItem[] {
  try {
    const raw = localStorage.getItem(OFFLINE_QUEUE_KEY);
    return raw ? (JSON.parse(raw) as OfflineInspectionItem[]) : [];
  } catch {
    return [];
  }
}

export function enqueueOfflineInspection(item: Omit<OfflineInspectionItem, 'offline_client_id' | 'queued_at'>): OfflineInspectionItem {
  const full: OfflineInspectionItem = {
    ...item,
    offline_client_id: `offline_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    queued_at: new Date().toISOString(),
  };
  const next = [full, ...getQueuedInspections()];
  localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(next));
  return full;
}

export async function flushOfflineInspections(accessToken: string): Promise<{ synced: number; failed: number }> {
  const queue = getQueuedInspections();
  if (!queue.length) return { synced: 0, failed: 0 };

  const remaining: OfflineInspectionItem[] = [];
  let synced = 0;

  for (const item of queue) {
    try {
      const res = await apiRequest(`/farms/${item.farm_id}/inspections`, {
        method: 'POST',
        accessToken,
        body: JSON.stringify({
          section_id: item.section_id,
          inspection_date: item.inspection_date,
          inspector_notes: item.inspector_notes,
          confirmed_status: item.confirmed_status,
          offline_client_id: item.offline_client_id,
        }),
      });
      if (res.success) {
        synced += 1;
      } else {
        remaining.push(item);
      }
    } catch {
      remaining.push(item);
    }
  }

  localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(remaining));
  return { synced, failed: remaining.length };
}
