import apiClient from "@/lib/api-client";
import type { Treatment, MedicalPackage, ApiResponse } from "@/types";

export const getTreatments = async (params?: Record<string, string>): Promise<ApiResponse<Treatment[]>> => {
  const { data } = await apiClient.get<ApiResponse<Treatment[]>>("/treatments", { params });
  return data;
};

export const getTreatmentById = async (id: string): Promise<ApiResponse<Treatment>> => {
  const { data } = await apiClient.get<ApiResponse<Treatment>>(`/treatments/${id}`);
  return data;
};

export const getTreatmentPackages = async (treatmentId: string): Promise<ApiResponse<MedicalPackage[]>> => {
  const { data } = await apiClient.get<ApiResponse<MedicalPackage[]>>(`/treatments/${treatmentId}/packages`);
  return data;
};
