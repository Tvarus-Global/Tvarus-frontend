import { useQuery } from "@tanstack/react-query";
import { getHospitals, getHospitalById } from "../service/hospitals.service";

export const useHospitals = (params?: Record<string, string>) => {
  return useQuery({
    queryKey: ["hospitals", params],
    queryFn: () => getHospitals(params),
  });
};

export const useHospitalById = (id: string) => {
  return useQuery({
    queryKey: ["hospitals", id],
    queryFn: () => getHospitalById(id),
    enabled: !!id,
  });
};
