import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getTreatmentSubCategories,
  getTreatmentSubCategoryById,
  createTreatmentSubCategory,
  updateTreatmentSubCategory,
} from "../service/treatment-subcategories.service";

export const useTreatmentSubCategories = (categoryId?: string, options?: { enabled?: boolean }) => {
  return useQuery({
    queryKey: ["treatment-subcategories", categoryId],
    queryFn: () => getTreatmentSubCategories(categoryId),
    ...options,
  });
};

export const useTreatmentSubCategoryById = (id: string) => {
  return useQuery({
    queryKey: ["treatment-subcategories", id],
    queryFn: () => getTreatmentSubCategoryById(id),
    enabled: !!id,
  });
};

export const useCreateTreatmentSubCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: { categoryId: string; name: string; description: string; recoveryTime: string }) =>
      createTreatmentSubCategory(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["treatment-subcategories"] });
    },
  });
};

export const useUpdateTreatmentSubCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: { categoryId: string; name: string; description: string; recoveryTime: string };
    }) => updateTreatmentSubCategory(id, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["treatment-subcategories"] });
      queryClient.invalidateQueries({ queryKey: ["treatment-subcategories", variables.id] });
    },
  });
};
