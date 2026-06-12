const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:4000';

export interface ApiEnvelope<T> {
  data: T;
  meta?: Record<string, unknown>;
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    cache: 'no-store',
  });

  const raw = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = raw?.message ?? `Request failed with status ${response.status}`;
    throw new ApiError(message, response.status);
  }

  if ('data' in raw) {
    return (raw as ApiEnvelope<T>).data;
  }

  return raw as T;
}
