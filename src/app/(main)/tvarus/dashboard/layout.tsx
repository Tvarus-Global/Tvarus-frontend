"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores";
import { Loader2 } from "lucide-react";
import TvarusAdminSidebar from "@/features/admin/ui/TvarusAdminSidebar";

export default function TvarusDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuthStore();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    // Wait until Zustand has finished rehydrating state from storage
    if (isLoading) return;

    if (!isAuthenticated || !user) {
      router.replace("/login/tvarus");
      return;
    }

    const permissions = user.permissions || [];
    if (!permissions.includes("TVARUS_DASHBOARD")) {
      router.replace("/login/tvarus");
      return;
    }

    setIsAuthorized(true);
  }, [isLoading, isAuthenticated, user, router]);

  if (isLoading || !isAuthorized) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
        <Loader2 className="w-10 h-10 text-primary-600 animate-spin mb-4" />
        <p className="text-gray-500 font-medium">Verifying session...</p>
      </div>
    );
  }

  return (
    <div id="dashboard-layout-container" className="min-h-[calc(100vh-80px)] bg-gray-50 flex flex-col md:flex-row bg-white">
      {/* Sidebar */}
      <TvarusAdminSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-full overflow-hidden">
        {children}
      </div>
    </div>
  );
}
