import { API_SUCCESS_CODES, getApiErrorMessage } from "@/lib/apiErrors";

export const API_URL = "https://api.misfitzstatz.com";

const MAINTENANCE_STORAGE_KEY = "server_back_in";
const MAINTENANCE_EVENT = "misfitz:maintenance";
const MAINTENANCE_COOLDOWN_SECONDS = 15 * 60;

function installMaintenanceResponseHandler(): void {
  if (typeof window === "undefined") return;

  const browserWindow = window as Window & {
    __misfitzMaintenanceFetchInstalled?: boolean;
  };

  if (browserWindow.__misfitzMaintenanceFetchInstalled) return;
  browserWindow.__misfitzMaintenanceFetchInstalled = true;

  const originalFetch = window.fetch.bind(window);
  const apiOrigin = new URL(API_URL, window.location.href).origin;

  window.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const response = await originalFetch(input, init);

    try {
      const requestUrl =
        input instanceof Request
          ? input.url
          : input instanceof URL
            ? input.toString()
            : String(input);

      const absoluteUrl = new URL(requestUrl, window.location.href);

      // Only inspect responses from this project's API. Other services,
      // Next assets, images, and unrelated fetch calls are left untouched.
      if (absoluteUrl.origin !== apiOrigin) return response;

      const payload = await response.clone().json().catch(() => null);
      const isMaintenancePayload =
        payload?.code === 503 &&
        payload?.content === "Server unavailable";

      // Also support a conventional HTTP 503 response from older deployments.
      const isMaintenanceResponse = isMaintenancePayload || response.status === 503;

      if (isMaintenanceResponse) {
        const retryAt =
          Math.floor(Date.now() / 1000) + MAINTENANCE_COOLDOWN_SECONDS;

        try {
          window.localStorage.setItem(MAINTENANCE_STORAGE_KEY, String(retryAt));
        } catch {
          // The in-memory event still activates the maintenance screen.
        }

        window.dispatchEvent(new CustomEvent(MAINTENANCE_EVENT));
      }
    } catch {
      // Inspection must never break or replace the original API response.
    }

    return response;
  };
}

installMaintenanceResponseHandler();


export interface ApiResult<T = unknown> {
  code: number;
  content: T | null;
  response: Response;
  error: string | null;
}

/** The single HTTP entry point for this project's API. Page-specific code still owns successful payload handling. */
export async function apiRequest<T = unknown>(input: string | URL, init: RequestInit = {}): Promise<ApiResult<T>> {
  const url = input instanceof URL ? input.toString() : input;
  let response: Response;
  try {
    response = await fetch(url, {
      ...init,
      credentials: init.credentials ?? "include",
      cache: init.cache ?? "no-store",
    });
  } catch {
    return { code: 402, content: null, response: new Response(null, { status: 503 }), error: getApiErrorMessage(402) };
  }

  const payload = await response.clone().json().catch(() => null) as
    | { code?: unknown; content?: T | null }
    | null;

  if (!payload || !Number.isInteger(payload.code)) {
    return { code: response.status || 500, content: null, response, error: "The API returned an invalid response." };
  }

  const code = payload.code as number;
  const content = payload.content ?? null;
  const error = content !== null || API_SUCCESS_CODES.has(code)
    ? null
    : getApiErrorMessage(code);

  return { code, content, response, error };
}

/** Response-compatible API transport for pages that parse their own successful payloads. */
export async function apiFetch(input: RequestInfo | URL, init: RequestInit = {}): Promise<Response> {
  const requestUrl = input instanceof Request ? input.url : input instanceof URL ? input.toString() : String(input);
  const target = new URL(requestUrl, typeof window === "undefined" ? API_URL : window.location.href);
  const apiOrigin = new URL(API_URL).origin;
  let response: Response;
  try {
    response = await fetch(input, {
      ...init,
      credentials: init.credentials ?? "include",
      cache: init.cache ?? "no-store",
    });
  } catch (error) {
    // A request cancelled by AbortController is expected during React effect
    // cleanup/navigation and must not be reported as an API connection failure.
    if (error instanceof DOMException && error.name === "AbortError") {
      throw error;
    }
    if (error instanceof Error && error.name === "AbortError") {
      throw error;
    }
    throw new ApiRequestError(402, getApiErrorMessage(402));
  }
  if (target.origin !== apiOrigin) return response;
  const payload = await response.clone().json().catch(() => null) as { code?: unknown; content?: unknown } | null;
  if (!payload || !Number.isInteger(payload.code)) return response;
  const code = payload.code as number;
  // 104/105 are expected auth-state results for session discovery, not transport failures.
  if (payload.content == null && !API_SUCCESS_CODES.has(code) && code !== 104 && code !== 105) {
    throw new ApiRequestError(code, getApiErrorMessage(code));
  }
  return response;
}

export class ApiRequestError extends Error {
  constructor(public readonly code: number, message: string) {
    super(message);
    this.name = "ApiRequestError";
  }
}
