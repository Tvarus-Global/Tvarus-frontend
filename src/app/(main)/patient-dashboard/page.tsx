"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores";
import { Card, CardContent, Button, Avatar } from "@heroui/react";
import { LogOut, HeartPulse, ShieldAlert, FileText, MapPin } from "lucide-react";

// ============================================
// Patient Dashboard Page
// ============================================

export default function PatientDashboard() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();

  useEffect(() => {
    // Basic route protection
    if (!isAuthenticated || user?.role !== "patient") {
      router.replace("/login/patient");
    }
  }, [isAuthenticated, user, router]);

  const handleLogout = () => {
    logout();
    router.replace("/login/patient");
  };

  if (!user) return null;

  return (
    <div className="container-custom py-12 px-4 flex-grow animate-scale-in">
      {/* Header Profile Section */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10 pb-6 border-b border-border/50">
        <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
          <Avatar className="w-20 h-20 border-2 border-rose-500/20 rounded-full">
            {user.avatar ? (
              <Avatar.Image src={user.avatar} alt={user.name} />
            ) : (
              <Avatar.Fallback>{user.name.charAt(0)}</Avatar.Fallback>
            )}
          </Avatar>
          <div>
            <span className="px-3 py-1 rounded-full text-xs font-bold text-rose-500 bg-rose-500/10 border border-rose-500/20 uppercase tracking-wider">
              {user.role} Account
            </span>
            <h1 className="text-3xl font-extrabold text-foreground mt-1 mb-1">
              Welcome, {user.name}
            </h1>
            <p className="text-sm text-muted">
              {user.email} (Google OAuth User ID: {user.id})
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

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Navigation / Actions */}
        <div className="space-y-6">
          <Card className="border border-border/50 bg-card/40 backdrop-blur-md shadow-md rounded-2xl">
            <CardContent className="p-6">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <HeartPulse className="w-5 h-5 text-rose-500" />
                Medical Travel Actions
              </h2>
              <div className="space-y-3">
                <Button fullWidth variant="ghost" className="justify-start font-medium text-sm rounded-xl py-6 hover:bg-slate-50 dark:hover:bg-slate-800">
                  Find Hospitals & Clinics
                </Button>
                <Button fullWidth variant="ghost" className="justify-start font-medium text-sm rounded-xl py-6 hover:bg-slate-50 dark:hover:bg-slate-800">
                  Request Second Opinion
                </Button>
                <Button fullWidth variant="ghost" className="justify-start font-medium text-sm rounded-xl py-6 hover:bg-slate-50 dark:hover:bg-slate-800">
                  Upload Medical Records
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Dashboard Summary */}
        <div className="lg:col-span-2 space-y-6">
          {/* Dashboard Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="border border-border/50 bg-card rounded-2xl p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-sm font-semibold text-muted">Active Treatment Cases</h3>
                <span className="p-2 bg-rose-500/10 rounded-xl text-rose-500">
                  <HeartPulse className="w-5 h-5" />
                </span>
              </div>
              <p className="text-3xl font-extrabold">1</p>
              <p className="text-xs text-muted mt-2">Cardiology Consultation - Fortis Hospital</p>
            </Card>

            <Card className="border border-border/50 bg-card rounded-2xl p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-sm font-semibold text-muted">Document Verification Status</h3>
                <span className="p-2 bg-amber-500/10 rounded-xl text-amber-500">
                  <ShieldAlert className="w-5 h-5" />
                </span>
              </div>
              <p className="text-3xl font-extrabold text-amber-500">Pending</p>
              <p className="text-xs text-muted mt-2">Waiting for records verification</p>
            </Card>
          </div>

          {/* Timeline / Recent Inquiries */}
          <Card className="border border-border/50 bg-card/60 rounded-2xl">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold mb-4">Your Recent Activities</h2>
              <div className="space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-border/60 pl-8">
                {/* Activity 1 */}
                <div className="relative">
                  <span className="absolute -left-8 top-1 w-6.5 h-6.5 rounded-full bg-rose-500/15 border border-rose-500 flex items-center justify-center text-rose-500 text-xs">
                    <HeartPulse className="w-3.5 h-3.5" />
                  </span>
                  <div className="text-left">
                    <h4 className="text-sm font-bold">Treatment inquiry submitted</h4>
                    <p className="text-xs text-muted mt-0.5">Cardiology Consult - requested quote from Fortis Hospital, Delhi.</p>
                    <span className="text-xxs text-muted font-semibold mt-1 inline-block">Just now</span>
                  </div>
                </div>

                {/* Activity 2 */}
                <div className="relative">
                  <span className="absolute -left-8 top-1 w-6.5 h-6.5 rounded-full bg-blue-500/15 border border-blue-500 flex items-center justify-center text-blue-500 text-xs">
                    <FileText className="w-3.5 h-3.5" />
                  </span>
                  <div className="text-left">
                    <h4 className="text-sm font-bold">Medical records verified</h4>
                    <p className="text-xs text-muted mt-0.5">ECG and angiogram reports uploaded & passed automated verification.</p>
                    <span className="text-xxs text-muted font-semibold mt-1 inline-block">2 hours ago</span>
                  </div>
                </div>

                {/* Activity 3 */}
                <div className="relative">
                  <span className="absolute -left-8 top-1 w-6.5 h-6.5 rounded-full bg-emerald-500/15 border border-emerald-500 flex items-center justify-center text-emerald-500 text-xs">
                    <MapPin className="w-3.5 h-3.5" />
                  </span>
                  <div className="text-left">
                    <h4 className="text-sm font-bold">Account created successfully</h4>
                    <p className="text-xs text-muted mt-0.5">Linked with Google OAuth identity. Patient role assigned.</p>
                    <span className="text-xxs text-muted font-semibold mt-1 inline-block">Today, 3:32 PM</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
