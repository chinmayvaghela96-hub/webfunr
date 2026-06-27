// ──────────────────────────────────────────────
// WebFurn — API Client Configuration
// ──────────────────────────────────────────────
//
// Central configuration for the REST API layer.
// Set NEXT_PUBLIC_API_BASE_URL in your .env.local
// to point at your backend (e.g. http://192.168.1.100:8000).
// The /api/v1 base path is appended automatically.
//
// When unset, the app falls back to local mock data.
//

/** Root URL of the backend server (no trailing slash) */
const API_ROOT = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

/** Full base path for all API requests */
export const API_BASE_URL = API_ROOT ? `${API_ROOT}/api/v1` : "";

/** Whether a real backend is configured */
export const IS_BACKEND_CONNECTED = API_BASE_URL.length > 0;

/** Default request headers (JSON) */
const DEFAULT_HEADERS: HeadersInit = {
  "Content-Type": "application/json",
  Accept: "application/json",
};

/** Typed error returned by API calls */
export class ApiError extends Error {
  constructor(
    public status: number,
    public statusText: string,
    message?: string,
  ) {
    super(message ?? `API Error: ${status} ${statusText}`);
    this.name = "ApiError";
  }
}

/**
 * Generic fetch wrapper with error handling.
 *
 * @param endpoint - Path relative to API_BASE_URL (e.g. "/catalog/products")
 * @param options  - Standard RequestInit overrides
 * @returns Parsed JSON response of type T
 */
export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  const response = await fetch(url, {
    ...options,
    headers: {
      ...DEFAULT_HEADERS,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new ApiError(response.status, response.statusText, body || undefined);
  }

  return response.json() as Promise<T>;
}
