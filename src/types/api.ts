/**
 * Matches backend `ErrorResponse` record:
 *   { code: string, message: string }
 *
 * Used for general errors (400, 401, 403, 404, 409, 500).
 */
export interface ErrorResponse {
  code: string;
  message: string;
}

/**
 * Matches backend `ValidationErrorResponse`:
 *   { code: "VALIDATION_FAILED", message: string, errors: { field: message } }
 *
 * Used for @Valid / ConstraintViolation errors (400).
 */
export interface ValidationErrorResponse extends ErrorResponse {
  errors: Record<string, string>;
}

/**
 * Unified API exception thrown by the API client.
 * Carries the HTTP status, backend error code, user-friendly message,
 * and optional per-field validation errors.
 */
export class ApiException extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly fieldErrors?: Record<string, string>;

  constructor(
    message: string,
    status: number,
    code: string,
    fieldErrors?: Record<string, string>,
  ) {
    super(message);
    this.name = "ApiException";
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }

  /** True when the backend returned per-field validation errors. */
  get isValidationError(): boolean {
    return this.code === "VALIDATION_FAILED" && !!this.fieldErrors && Object.keys(this.fieldErrors).length > 0;
  }
}
