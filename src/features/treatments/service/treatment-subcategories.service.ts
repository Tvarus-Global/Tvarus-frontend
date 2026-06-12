import apiClient from "@/lib/api-client";
import type { TreatmentSubCategory, ApiResponse } from "@/types";

export const getTreatmentSubCategories = async (categoryId?: string): Promise<ApiResponse<TreatmentSubCategory[]>> => {
  const params = categoryId ? { categoryId } : undefined;
  const { data } = await apiClient.get<ApiResponse<TreatmentSubCategory[]>>("/treatment-subcategories", { params });
  return data;
};

export const getTreatmentSubCategoryById = async (id: string): Promise<ApiResponse<TreatmentSubCategory>> => {
  const { data } = await apiClient.get<ApiResponse<TreatmentSubCategory>>(`/treatment-subcategories/${id}`);
  return data;
};

export const createTreatmentSubCategory = async (payload: { categoryId: string; name: string; description: string; recoveryTime: string }): Promise<ApiResponse<TreatmentSubCategory>> => {
  const { data } = await apiClient.post<ApiResponse<TreatmentSubCategory>>("/treatment-subcategories", payload);
  return data;
};

export const updateTreatmentSubCategory = async (id: string, payload: { categoryId: string; name: string; description: string; recoveryTime: string }): Promise<ApiResponse<TreatmentSubCategory>> => {
  const { data } = await apiClient.put<ApiResponse<TreatmentSubCategory>>(`/treatment-subcategories/${id}`, payload);
  return data;
};
