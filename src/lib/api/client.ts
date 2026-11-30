import { createTimeoutSignal } from '#lib/utils/index.ts';

class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function fetchWithTimeout(
  url: string,
  timeoutMs = 6000,
  externalSignal?: AbortSignal,
  init: RequestInit = {}
): Promise<Response> {
  const req = createTimeoutSignal(timeoutMs, externalSignal);
  try {
    return await fetch(url, {
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      ...init,
      signal: req.signal,
    });
  } finally {
    req.cleanup();
  }
}

export async function fetchJson<T>(
  url: string,
  timeoutMs = 6000,
  externalSignal?: AbortSignal,
  init: RequestInit = {}
): Promise<T> {
  const res = await fetchWithTimeout(url, timeoutMs, externalSignal, init);
  if (!res.ok) {
    throw new ApiError(`Request failed with status ${res.status}`, res.status);
  }
  return (await res.json()) as T;
}
