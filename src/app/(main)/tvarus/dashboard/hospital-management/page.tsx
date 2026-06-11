import { Metadata } from "next";
import AdminHospitalsView from "@/features/admin/ui/AdminHospitalsView";

export const metadata: Metadata = {
  title: "Admin Hospitals | TVARUS",
  description: "Manage partner hospitals and team members",
};

export default function AdminHospitalsPage() {
  return <AdminHospitalsView />;
}
