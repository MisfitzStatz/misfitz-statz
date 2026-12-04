export interface ApiEnvelope<T = unknown> {
  code: number;
  content: T | null;
}

export async function readApiResponse<T = unknown>(response: Response): Promise<ApiEnvelope<T>> {
  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new Error("Invalid response from the API.");
  }

  if (!payload || typeof payload !== "object" || !Number.isInteger((payload as { code?: unknown }).code)) {
    throw new Error("The API returned an invalid response.");
  }

  const envelope = payload as { code: number; content?: T | null };
  return { code: envelope.code, content: envelope.content ?? null };
}

export function isApiCode<T>(result: ApiEnvelope<T>, ...codes: number[]): boolean {
  return codes.includes(result.code);
}

export function apiContent<T>(result: ApiEnvelope<T>): T {
  if (result.content === null || result.content === undefined) {
    throw new Error("The API response did not contain the expected content.");
  }
  return result.content;
}
