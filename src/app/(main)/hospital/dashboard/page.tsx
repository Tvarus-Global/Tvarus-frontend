"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores";
import { Card, CardContent, Button, Avatar } from "@heroui/react";
import { LogOut, ShieldCheck, Plus, PackageCheck, Send, Activity, Users } from "lucide-react";

// ============================================
// Hospital Representative Dashboard Page
// ============================================

export default function HospitalDashboard() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();

  useEffect(() => {
    // Basic route protection
    if (!isAuthenticated || !user) {
      router.replace("/login/hospital");
      return;
    }

    const hasPermission = user.permissions?.includes("HOSPITAL_DASHBOARD") || user.role === "hospital";
    if (!hasPermission) {
      router.replace("/login/hospital");
    }
  }, [isAuthenticated, user, router]);

  const handleLogout = () => {
    logout();
    router.replace("/login/hospital");
  };

  if (!user) return null;

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 animate-scale-in">
      <div className="container-custom mx-auto max-w-7xl">
        {/* Header Profile Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10 pb-6 border-b border-border/50">
          <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
            <Avatar className="w-20 h-20 border-2 border-emerald-500/20 rounded-full">
              {user.avatar ? (
                <Avatar.Image src={user.avatar} alt={user.name} />
              ) : (
                <Avatar.Fallback>{user.name.charAt(0)}</Avatar.Fallback>
              )}
            </Avatar>
            <div>
              <span className="px-3 py-1 rounded-full text-xs font-bold text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 uppercase tracking-wider">
                {user.role} Account
              </span>
              <h1 className="text-3xl font-extrabold text-foreground mt-1 mb-1">
                Welcome, {user.name}
              </h1>
              <p className="text-sm text-muted">
                Hospital Administrator Console | {user.email}
              </p>
            </div>
          </div>

          <Button
            variant="danger-soft"
            onPress={handleLogout}
            className="rounded-xl font-semibold px-6 flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>

        {/* Main Content Area */}
        <div className="space-y-8">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-primary-100 text-primary-600 rounded-lg">
               <Activity size={24} />
             </div>
             <h2 className="text-2xl font-bold text-gray-900">Analytics Overview</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border border-border/50 bg-card rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-sm font-semibold text-muted uppercase tracking-wider">Active Referrals</h3>
                <span className="p-2.5 bg-emerald-500/10 rounded-xl text-emerald-500">
                  <ShieldCheck className="w-6 h-6" />
                </span>
              </div>
              <p className="text-4xl font-extrabold">8</p>
              <div className="flex items-center gap-2 mt-4 text-sm">
                <span className="text-emerald-500 font-medium">+2 this week</span>
                <span className="text-muted">(3 pending)</span>
              </div>
            </Card>

            <Card className="border border-border/50 bg-card rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-sm font-semibold text-muted uppercase tracking-wider">Treatment Packages</h3>
                <span className="p-2.5 bg-blue-500/10 rounded-xl text-blue-500">
                  <PackageCheck className="w-6 h-6" />
                </span>
              </div>
              <p className="text-4xl font-extrabold text-blue-600">24</p>
              <div className="flex items-center gap-2 mt-4 text-sm">
                 <span className="text-muted">Active package offerings</span>
              </div>
            </Card>

            <Card className="border border-border/50 bg-card rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-sm font-semibold text-muted uppercase tracking-wider">Total Patients</h3>
                <span className="p-2.5 bg-amber-500/10 rounded-xl text-amber-500">
                  <Users className="w-6 h-6" />
                </span>
              </div>
              <p className="text-4xl font-extrabold text-amber-600">1,248</p>
              <div className="flex items-center gap-2 mt-4 text-sm">
                 <span className="text-amber-500 font-medium">+15% vs last month</span>
              </div>
            </Card>

            <Card className="border border-border/50 bg-card rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-sm font-semibold text-muted uppercase tracking-wider">Inquiries Answered</h3>
                <span className="p-2.5 bg-purple-500/10 rounded-xl text-purple-500">
                  <Send className="w-6 h-6" />
                </span>
              </div>
              <p className="text-4xl font-extrabold text-purple-600">92%</p>
              <div className="flex items-center gap-2 mt-4 text-sm">
                 <span className="text-muted">Average response rating</span>
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="border border-border/50 bg-card/60 rounded-2xl shadow-sm">
              <CardContent className="p-8 flex flex-col justify-between h-full">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold">Recent Packages</h2>
                    <p className="text-sm text-muted mt-1">Recently added or updated treatment plans</p>
                  </div>
                  <Button size="sm" variant="primary" className="rounded-lg font-semibold bg-emerald-600 flex items-center gap-2" onPress={() => router.push('/hospital/dashboard/packages')}>
                    View All
                  </Button>
                </div>
                <div className="space-y-4">
                  <div className="p-5 rounded-xl border border-border/60 bg-card/40 flex items-center justify-between hover:bg-gray-50 transition-colors">
                    <div className="text-left">
                      <h4 className="text-base font-bold text-gray-900">Comprehensive Cardiac Bypass Package</h4>
                      <p className="text-sm text-muted mt-1">Duration: 10 Days | Includes: Accommodation, ICU</p>
                    </div>
                    <div className="text-right">
                      <p className="text-base font-bold text-emerald-600">$5,800</p>
                      <p className="text-xs text-muted">USD</p>
                    </div>
                  </div>

                  <div className="p-5 rounded-xl border border-border/60 bg-card/40 flex items-center justify-between hover:bg-gray-50 transition-colors">
                    <div className="text-left">
                      <h4 className="text-base font-bold text-gray-900">Total Knee Replacement (Single Joint)</h4>
                      <p className="text-sm text-muted mt-1">Duration: 7 Days | Includes: Implant cost</p>
                    </div>
                    <div className="text-right">
                      <p className="text-base font-bold text-emerald-600">$4,200</p>
                      <p className="text-xs text-muted">USD</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border border-border/50 bg-card/60 rounded-2xl shadow-sm">
              <CardContent className="p-8 flex flex-col justify-between h-full">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold">Recent Referrals</h2>
                    <p className="text-sm text-muted mt-1">Incoming patient treatment requests</p>
                  </div>
                  <Button size="sm" variant="outline" className="rounded-lg font-semibold flex items-center gap-2" onPress={() => router.push('/hospital/dashboard/referrals')}>
                    View All
                  </Button>
                </div>
                <div className="flex flex-col items-center justify-center py-12 text-center text-gray-500 bg-gray-50/50 rounded-xl border border-dashed border-gray-200">
                   <Users className="w-12 h-12 text-gray-300 mb-3" />
                   <p className="font-medium text-gray-600">No new referrals today</p>
                   <p className="text-sm mt-1">Check back later or review pending ones.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
