import { useQuery } from "@tanstack/react-query";
import { getTreatments, getTreatmentById, getTreatmentPackages } from "../service/treatments.service";

export const useTreatments = (params?: Record<string, string>) => {
  return useQuery({
    queryKey: ["treatments", params],
    queryFn: () => getTreatments(params),
  });
};

export const useTreatmentById = (id: string) => {
  return useQuery({
    queryKey: ["treatments", id],
    queryFn: () => getTreatmentById(id),
    enabled: !!id,
  });
};

export const useTreatmentPackages = (treatmentId: string) => {
  return useQuery({
    queryKey: ["treatments", treatmentId, "packages"],
    queryFn: () => getTreatmentPackages(treatmentId),
    enabled: !!treatmentId,
  });
};
