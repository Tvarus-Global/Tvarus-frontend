import apiClient from "@/lib/api-client";
import type { ForgotPasswordPayload, ForgotPasswordResponse } from "../types";

export const forgotPassword = async (payload: ForgotPasswordPayload): Promise<ForgotPasswordResponse> => {
  const { data } = await apiClient.post<ForgotPasswordResponse>("/auth/password/forgot", payload);
  return data;
};
