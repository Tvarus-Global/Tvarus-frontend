import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getTreatmentPackages,
  getTreatmentPackageById,
  createTreatmentPackage,
  updateTreatmentPackage,
  deleteTreatmentPackage,
} from "../service/treatment-packages.service";
import type { TreatmentPackage } from "@/types";

export const useTreatmentPackages = (params?: { subCategoryId?: string; hospitalId?: string }) => {
  return useQuery({
    queryKey: ["treatment-packages", params],
    queryFn: () => getTreatmentPackages(params),
  });
};

export const useTreatmentPackageById = (id: string) => {
  return useQuery({
    queryKey: ["treatment-packages", id],
    queryFn: () => getTreatmentPackageById(id),
    enabled: !!id,
  });
};

export const useCreateTreatmentPackage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: Omit<TreatmentPackage, "id" | "status" | "createdBy" | "createdAt">) => 
      createTreatmentPackage(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["treatment-packages"] });
    },
  });
};

export const useUpdateTreatmentPackage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: Partial<Omit<TreatmentPackage, "id" | "status" | "createdBy" | "createdAt">>;
    }) => updateTreatmentPackage(id, payload),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["treatment-packages"] });
      queryClient.invalidateQueries({ queryKey: ["treatment-packages", variables.id] });
    },
  });
};

export const useDeleteTreatmentPackage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteTreatmentPackage(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["treatment-packages"] });
    },
  });
};
