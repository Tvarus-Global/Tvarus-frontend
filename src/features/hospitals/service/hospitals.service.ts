import apiClient from "@/lib/api-client";
import type { Hospital, ApiResponse } from "@/types";

export const getHospitals = async (params?: Record<string, string>): Promise<ApiResponse<Hospital[]>> => {
  const { data } = await apiClient.get<ApiResponse<Hospital[]>>("/hospitals", { params });
  return data;
};

export const getHospitalById = async (id: string): Promise<ApiResponse<Hospital>> => {
  const { data } = await apiClient.get<ApiResponse<Hospital>>(`/hospitals/${id}`);
  return data;
};
