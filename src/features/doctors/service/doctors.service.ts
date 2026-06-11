import apiClient from "@/lib/api-client";
import type { Doctor, ApiResponse } from "@/types";

export const getDoctors = async (params?: Record<string, string>): Promise<ApiResponse<Doctor[]>> => {
  const { data } = await apiClient.get<ApiResponse<Doctor[]>>("/doctors", { params });
  return data;
};

export const getDoctorById = async (id: string): Promise<ApiResponse<Doctor>> => {
  const { data } = await apiClient.get<ApiResponse<Doctor>>(`/doctors/${id}`);
  return data;
};
