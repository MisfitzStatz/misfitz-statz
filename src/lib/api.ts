export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "https://api.misfitzstatz.com";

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
