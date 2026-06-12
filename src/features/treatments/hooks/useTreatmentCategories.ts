import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getTreatmentCategories,
  getTreatmentCategoryById,
  createTreatmentCategory,
  updateTreatmentCategory,
} from "../service/treatment-categories.service";

export const useTreatmentCategories = () => {
  return useQuery({
    queryKey: ["treatment-categories"],
    queryFn: () => getTreatmentCategories(),
  });
};

export const useTreatmentCategoryById = (id: string) => {
  return useQuery({
    queryKey: ["treatment-categories", id],
    queryFn: () => getTreatmentCategoryById(id),
    enabled: !!id,
  });
};

export const useCreateTreatmentCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: { name: string; description: string }) => createTreatmentCategory(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["treatment-categories"] });
    },
  });
};

export const useUpdateTreatmentCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: { name: string; description: string } }) =>
      updateTreatmentCategory(id, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["treatment-categories"] });
      queryClient.invalidateQueries({ queryKey: ["treatment-categories", variables.id] });
    },
  });
};
