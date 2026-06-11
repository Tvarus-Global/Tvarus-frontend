"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores";
import { Card, CardContent, Button, Avatar } from "@heroui/react";
import { LogOut, Stethoscope, Video, Clipboard, Users } from "lucide-react";

// ============================================
// Doctor Dashboard Page
// ============================================

export default function DoctorDashboard() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();

  useEffect(() => {
    // Basic route protection
    if (!isAuthenticated || user?.role !== "doctor") {
      router.replace("/login/doctor");
    }
  }, [isAuthenticated, user, router]);

  const handleLogout = () => {
    logout();
    router.replace("/login/doctor");
  };

  if (!user) return null;

  return (
    <div className="container-custom py-12 px-4 flex-grow animate-scale-in">
      {/* Header Profile Section */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10 pb-6 border-b border-border/50">
        <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
          <Avatar className="w-20 h-20 border-2 border-blue-500/20 rounded-full">
            {user.avatar ? (
              <Avatar.Image src={user.avatar} alt={user.name} />
            ) : (
              <Avatar.Fallback>{user.name.charAt(0)}</Avatar.Fallback>
            )}
          </Avatar>
          <div>
            <span className="px-3 py-1 rounded-full text-xs font-bold text-blue-500 bg-blue-500/10 border border-blue-500/20 uppercase tracking-wider">
              {user.role} Account
            </span>
            <h1 className="text-3xl font-extrabold text-foreground mt-1 mb-1">
              Welcome, {user.name}
            </h1>
            <p className="text-sm text-muted">
              Medical Expert Panel | {user.email}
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
        {/* Left Column - Actions */}
        <div className="space-y-6">
          <Card className="border border-border/50 bg-card/40 backdrop-blur-md shadow-md rounded-2xl">
            <CardContent className="p-6">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-blue-500" />
                Expert Console
              </h2>
              <div className="space-y-3">
                <Button fullWidth variant="ghost" className="justify-start font-medium text-sm rounded-xl py-6 hover:bg-slate-50 dark:hover:bg-slate-800">
                  Patient Consultation Queue
                </Button>
                <Button fullWidth variant="ghost" className="justify-start font-medium text-sm rounded-xl py-6 hover:bg-slate-50 dark:hover:bg-slate-800">
                  Review Second Opinions
                </Button>
                <Button fullWidth variant="ghost" className="justify-start font-medium text-sm rounded-xl py-6 hover:bg-slate-50 dark:hover:bg-slate-800">
                  Update Availability Calendar
                </Button>
                <Button fullWidth variant="ghost" className="justify-start font-medium text-sm rounded-xl py-6 hover:bg-slate-50 dark:hover:bg-slate-800">
                  View Consultation History
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Summary */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border border-border/50 bg-card rounded-2xl p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xs font-semibold text-muted">Consultations Today</h3>
                <span className="p-2 bg-blue-500/10 rounded-xl text-blue-500">
                  <Video className="w-5 h-5" />
                </span>
              </div>
              <p className="text-3xl font-extrabold">3</p>
              <p className="text-xs text-muted mt-2">Next at 5:00 PM (GMT+5:30)</p>
            </Card>

            <Card className="border border-border/50 bg-card rounded-2xl p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xs font-semibold text-muted">Opinions Requested</h3>
                <span className="p-2 bg-purple-500/10 rounded-xl text-purple-500">
                  <Clipboard className="w-5 h-5" />
                </span>
              </div>
              <p className="text-3xl font-extrabold text-purple-500">5</p>
              <p className="text-xs text-muted mt-2">Pending medical history reviews</p>
            </Card>

            <Card className="border border-border/50 bg-card rounded-2xl p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xs font-semibold text-muted">Patients Assigned</h3>
                <span className="p-2 bg-emerald-500/10 rounded-xl text-emerald-500">
                  <Users className="w-5 h-5" />
                </span>
              </div>
              <p className="text-3xl font-extrabold text-emerald-500">12</p>
              <p className="text-xs text-muted mt-2">Total active global patients</p>
            </Card>
          </div>

          <Card className="border border-border/50 bg-card/60 rounded-2xl">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold mb-4">Upcoming Schedule</h2>
              <div className="space-y-4">
                <div className="p-4 rounded-xl border border-border/60 bg-card/40 flex items-center justify-between">
                  <div className="text-left">
                    <p className="text-xs font-semibold text-blue-500 mb-1">Telehealth Consult</p>
                    <h4 className="text-sm font-bold">Patient: Michael Jordan (USA)</h4>
                    <p className="text-xs text-muted">Subject: Bypass Surgery Opinion Review</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold">5:00 PM</p>
                    <p className="text-xxs text-muted font-medium">In 15 mins</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-border/60 bg-card/40 flex items-center justify-between opacity-80">
                  <div className="text-left">
                    <p className="text-xs font-semibold text-purple-500 mb-1">Second Opinion Report</p>
                    <h4 className="text-sm font-bold">Patient: Fatima Ali (Oman)</h4>
                    <p className="text-xs text-muted">Subject: Liver transplant feasibility review</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold">Tomorrow</p>
                    <p className="text-xxs text-muted font-medium">Due by 12:00 PM</p>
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
