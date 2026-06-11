import { Metadata } from "next";
import HospitalManagementView from "@/features/hospitals/ui/HospitalManagementView";

export const metadata: Metadata = {
  title: "Hospital Management | TVARUS Hospital Portal",
  description: "Manage hospital details and administrative staff",
};

export default function HospitalManagementPage() {
  return <HospitalManagementView />;
}
