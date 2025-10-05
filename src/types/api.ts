export type ApiError = {
  message: string;
  status?: number;
  code?: string;
  details?: unknown;
};
