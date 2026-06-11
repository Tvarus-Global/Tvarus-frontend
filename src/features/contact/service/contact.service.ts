import apiClient from "@/lib/api-client";
import type { ApiResponse } from "@/types";

export const submitInquiry = async (payload: {
  name: string;
  email: string;
  phone?: string;
  message: string;
  type?: string;
}): Promise<ApiResponse<{ id: string }>> => {
  const { data } = await apiClient.post<ApiResponse<{ id: string }>>("/contact", payload);
  return data;
};

export const requestQuote = async (payload: {
  name: string;
  email: string;
  phone?: string;
  treatmentId?: string;
  message: string;
}): Promise<ApiResponse<{ id: string }>> => {
  const { data } = await apiClient.post<ApiResponse<{ id: string }>>("/quote", payload);
  return data;
};
