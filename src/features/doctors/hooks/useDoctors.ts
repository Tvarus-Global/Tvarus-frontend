import { useQuery } from "@tanstack/react-query";
import { getDoctors, getDoctorById } from "../service/doctors.service";

export const useDoctors = (params?: Record<string, string>) => {
  return useQuery({
    queryKey: ["doctors", params],
    queryFn: () => getDoctors(params),
  });
};

export const useDoctorById = (id: string) => {
  return useQuery({
    queryKey: ["doctors", id],
    queryFn: () => getDoctorById(id),
    enabled: !!id,
  });
};
