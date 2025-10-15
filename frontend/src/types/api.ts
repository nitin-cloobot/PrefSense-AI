/**
 * API related types for PrefSense AI
 */

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface ErrorResponse {
  detail: string | Record<string, string[]>;
  status_code?: number;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}

export interface ApiKeyRequest {
  gemini_api_key: string;
}
