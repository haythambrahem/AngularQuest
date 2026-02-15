export interface ApiResponse<T> {
  data?: T;
  message?: string;
  error?: string;
  status: number;
}

export interface ErrorResponse {
  message: string;
  timestamp?: string;
  path?: string;
}
