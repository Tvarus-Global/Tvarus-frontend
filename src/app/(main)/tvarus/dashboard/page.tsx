import { Metadata } from "next";
import TvarusDashboardAnalyticsView from "@/features/admin/ui/TvarusDashboardAnalyticsView";

export const metadata: Metadata = {
  title: "Overview Analytics | TVARUS Admin",
  description: "High-level metrics and performance indicators for TVARUS Global",
};

export default function TvarusDashboardPage() {
  return <TvarusDashboardAnalyticsView />;
}
