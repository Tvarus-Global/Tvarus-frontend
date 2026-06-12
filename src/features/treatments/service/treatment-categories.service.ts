import apiClient from "@/lib/api-client";
import type { TreatmentCategory, ApiResponse } from "@/types";

export const getTreatmentCategories = async (): Promise<ApiResponse<TreatmentCategory[]>> => {
  const { data } = await apiClient.get<ApiResponse<TreatmentCategory[]>>("/treatment-categories");
  return data;
};

export const getTreatmentCategoryById = async (id: string): Promise<ApiResponse<TreatmentCategory>> => {
  const { data } = await apiClient.get<ApiResponse<TreatmentCategory>>(`/treatment-categories/${id}`);
  return data;
};

export const createTreatmentCategory = async (payload: { name: string; description: string }): Promise<ApiResponse<TreatmentCategory>> => {
  const { data } = await apiClient.post<ApiResponse<TreatmentCategory>>("/treatment-categories", payload);
  return data;
};

export const updateTreatmentCategory = async (id: string, payload: { name: string; description: string }): Promise<ApiResponse<TreatmentCategory>> => {
  const { data } = await apiClient.put<ApiResponse<TreatmentCategory>>(`/treatment-categories/${id}`, payload);
  return data;
};
