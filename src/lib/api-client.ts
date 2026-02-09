import { ApiException } from "@/types";
import type { ErrorResponse, ValidationErrorResponse } from "@/types";

// const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://65.21.51.215:8020/v1";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

interface RequestConfig {
  headers?: Record<string, string>;
  params?: Record<string, string>;
}

/**
 * Type guard: check if the body is a ValidationErrorResponse (has `errors` map).
 */
function isValidationError(body: ErrorResponse): body is ValidationErrorResponse {
  return (
    "errors" in body &&
    typeof (body as ValidationErrorResponse).errors === "object" &&
    (body as ValidationErrorResponse).errors !== null
  );
}

/**
 * Parse the backend JSON error body into an `ApiException`.
 *
 * Backend returns two shapes:
 *   - ErrorResponse           → { code, message }
 *   - ValidationErrorResponse → { code, message, errors: { field: msg } }
 */
async function parseErrorResponse(response: Response): Promise<ApiException> {
  try {
    const body: ErrorResponse = await response.json();

    const message = body.message || `Request failed with status ${response.status}`;
    const code = body.code || "UNKNOWN_ERROR";
    const fieldErrors = isValidationError(body) ? body.errors : undefined;

    return new ApiException(message, response.status, code, fieldErrors);
  } catch {
    return new ApiException(
      `Request failed with status ${response.status}`,
      response.status,
      "NETWORK_ERROR",
    );
  }
}

async function request<T>(
  method: HttpMethod,
  endpoint: string,
  body?: unknown,
  config?: RequestConfig,
): Promise<T> {
  const url = new URL(`${API_BASE_URL}${endpoint}`);

  if (config?.params) {
    Object.entries(config.params).forEach(([key, value]) => {
      url.searchParams.append(key, value);
    });
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...config?.headers,
  };

  let response: Response;

  try {
    response = await fetch(url.toString(), {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiException(
      "Unable to connect to the server. Please check your internet connection and try again.",
      0,
      "NETWORK_ERROR",
    );
  }

  if (!response.ok) {
    throw await parseErrorResponse(response);
  }

  // Handle 204 No Content
  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export const apiClient = {
  get<T>(endpoint: string, config?: RequestConfig): Promise<T> {
    return request<T>("GET", endpoint, undefined, config);
  },

  post<T>(endpoint: string, body?: unknown, config?: RequestConfig): Promise<T> {
    return request<T>("POST", endpoint, body, config);
  },

  put<T>(endpoint: string, body?: unknown, config?: RequestConfig): Promise<T> {
    return request<T>("PUT", endpoint, body, config);
  },

  patch<T>(endpoint: string, body?: unknown, config?: RequestConfig): Promise<T> {
    return request<T>("PATCH", endpoint, body, config);
  },

  delete<T>(endpoint: string, config?: RequestConfig): Promise<T> {
    return request<T>("DELETE", endpoint, undefined, config);
  },
};
