export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: unknown[];
  };
  meta?: {
    request_id: string;
    timestamp: string;
  };
}

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined) || 'http://localhost:4000/api/v1';

export async function apiRequest<T>(
  path: string,
  options: RequestInit & { accessToken?: string } = {}
): Promise<ApiResponse<T>> {
  const { accessToken, headers, ...rest } = options;
  const reqHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(headers as Record<string, string> | undefined),
  };
  if (accessToken) {
    reqHeaders.Authorization = `Bearer ${accessToken}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...rest,
    headers: reqHeaders,
  });

  return (await res.json()) as ApiResponse<T>;
}

export async function fetchApiHealth() {
  return apiRequest<{
    service: string;
    version: string;
    status: string;
    integrations: Record<string, string>;
  }>('/health');
}
