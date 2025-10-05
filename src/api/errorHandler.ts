import { isAxiosError } from "axios";
import { ApiError } from "../types/api";

export const handleApiError = (error: unknown): ApiError => {
  if (isAxiosError(error)) {
    return {
      message: error.message,
      status: error.response?.status,
      code: error.code,
      details: error.response?.data,
    };
  }
  return {
    message: 'An unknown error occurred',
    details: error,
  };
};
