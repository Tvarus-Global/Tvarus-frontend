import apiClient from "@/lib/api-client";
import type { TreatmentPackage, ApiResponse } from "@/types";

export const getTreatmentPackages = async (
  params?: { subCategoryId?: string; hospitalId?: string }
): Promise<ApiResponse<TreatmentPackage[]>> => {
  const { data } = await apiClient.get<ApiResponse<TreatmentPackage[]>>("/treatment-packages", { params });
  return data;
};

export const getTreatmentPackageById = async (id: string): Promise<ApiResponse<TreatmentPackage>> => {
  const { data } = await apiClient.get<ApiResponse<TreatmentPackage>>(`/treatment-packages/${id}`);
  return data;
};

export const createTreatmentPackage = async (payload: Omit<TreatmentPackage, "id" | "status" | "createdBy" | "createdAt">): Promise<ApiResponse<TreatmentPackage>> => {
  const { data } = await apiClient.post<ApiResponse<TreatmentPackage>>("/treatment-packages", payload);
  return data;
};

export const updateTreatmentPackage = async (
  id: string, 
  payload: Partial<Omit<TreatmentPackage, "id" | "status" | "createdBy" | "createdAt">>
): Promise<ApiResponse<TreatmentPackage>> => {
  const { data } = await apiClient.put<ApiResponse<TreatmentPackage>>(`/treatment-packages/${id}`, payload);
  return data;
};

export const deleteTreatmentPackage = async (id: string): Promise<ApiResponse<null>> => {
  const { data } = await apiClient.delete<ApiResponse<null>>(`/treatment-packages/${id}`);
  return data;
};
