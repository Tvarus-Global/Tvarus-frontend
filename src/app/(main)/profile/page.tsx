"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores";
import { Card, CardContent, Button, Avatar } from "@heroui/react";
import {
  User,
  Mail,
  Shield,
  Key,
  Calendar,
  Lock,
  ArrowLeft,
  Settings,
  CheckCircle,
  Copy,
  Check,
} from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

// ============================================
// Profile Management Page
// ============================================

export default function ProfilePage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();

  const [activeTab, setActiveTab] = useState<"personal" | "security">("personal");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // Route protection: redirect to login if not authenticated
    if (!isAuthenticated) {
      router.replace("/login");
    }
  }, [isAuthenticated, router]);

  // Sync state with store user data
  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setPhone("+91 98765 43210"); // Mock placeholder phone number
    }
  }, [user]);

  if (!user) return null;

  const handleCopyId = () => {
    navigator.clipboard.writeText(user.id);
    setIsCopied(true);
    toast.success("User ID copied to clipboard!");
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Name cannot be empty!");
      return;
    }
    setIsSaving(true);
    setTimeout(() => {
      // Update local state in Zustand (if needed, or just mock)
      useAuthStore.setState((state) => {
        if (state.user) {
          return {
            user: { ...state.user, name: name.trim() },
          };
        }
        return state;
      });
      setIsSaving(false);
      toast.success("Profile details updated successfully!");
    }, 800);
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("Please fill in all password fields.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match!");
      return;
    }
    setIsSaving(true);

    try {
      const response = await fetch("http://13.233.92.24:8080/api/v1/auth/password/change", {
        method: "POST",
        headers: {
          "accept": "*/*",
          "Content-Type": "application/json",
          ...(user?.token ? { "Authorization": `Bearer ${user.token}` } : {})
        },
        body: JSON.stringify({
          oldPassword: currentPassword,
          newPassword: newPassword,
        }),
      });

      if (response.ok) {
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        toast.success("Password updated successfully!");
      } else {
        const errorData = await response.json().catch(() => ({}));
        toast.error(errorData.message || "Failed to update password. Please check your current password.");
      }
    } catch (error) {
      toast.error("An error occurred while updating the password.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto animate-scale-in">
        {/* Back Link */}
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-slate-500 hover:text-sky-600 transition-colors text-sm font-semibold mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to Home
        </button>

        {/* Profile Card Header Banner */}
        <div className="relative bg-white/70 backdrop-blur-xl rounded-[2rem] p-8 sm:p-10 shadow-xl overflow-hidden mb-8 group border border-white/80">
          {/* Glassmorphism abstract blobs */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none rounded-[2rem]">
            <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[150%] bg-gradient-to-br from-sky-400/20 via-indigo-400/10 to-transparent blur-3xl rounded-full transform -rotate-12 transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute -bottom-[20%] -right-[10%] w-[40%] h-[120%] bg-gradient-to-tl from-emerald-400/15 via-sky-400/15 to-transparent blur-3xl rounded-full transform rotate-12 transition-transform duration-700 group-hover:scale-105" />
            {/* Mesh grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000003_1px,transparent_1px),linear-gradient(to_bottom,#00000003_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] opacity-70" />
          </div>
          
          <div className="relative flex flex-col md:flex-row items-center md:items-start gap-8 text-center md:text-left z-10">
            {/* Avatar with glowing effect */}
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-sky-300 to-indigo-300 rounded-full blur opacity-40 group-hover:opacity-70 transition duration-500" />
              <Avatar className="relative w-28 h-28 sm:w-32 sm:h-32 border-4 border-white rounded-full shadow-lg bg-sky-50 text-sky-600 text-4xl font-extrabold shrink-0 ring-4 ring-sky-50 overflow-hidden">
                {user.avatar ? (
                  <Avatar.Image src={user.avatar} alt={user.name} className="object-cover" />
                ) : (
                  <Avatar.Fallback className="bg-gradient-to-br from-sky-50 to-indigo-50 text-sky-600 text-5xl sm:text-6xl flex items-center justify-center w-full h-full">
                    {user.name.charAt(0)}
                  </Avatar.Fallback>
                )}
              </Avatar>
            </div>

            <div className="flex-grow pt-2">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-3">
                <span className="px-3.5 py-1.5 rounded-full text-[11px] font-bold text-sky-700 bg-sky-100/80 border border-sky-200/50 uppercase tracking-widest shadow-sm backdrop-blur-md">
                  {(user.roles && user.roles.length > 0) ? user.roles[0].replace(/_/g, " ") : (user.role || "User")}
                </span>
                <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold text-emerald-700 bg-emerald-100/80 border border-emerald-200/50 uppercase tracking-widest shadow-sm backdrop-blur-md">
                  <div className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </div>
                  Active
                </span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight mb-2">
                {user.name}
              </h1>
              <div className="flex items-center justify-center md:justify-start gap-2 text-slate-500 text-sm sm:text-base font-medium">
                <Mail className="w-4 h-4 text-sky-500/70" />
                {user.email}
              </div>
            </div>
          </div>
        </div>

        {/* Profile Tabs & Form Settings */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Navigation Sidebar */}
          <div className="md:col-span-1 space-y-2">
            <button
              onClick={() => setActiveTab("personal")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                activeTab === "personal"
                  ? "bg-sky-600 text-white shadow-md shadow-sky-600/10"
                  : "bg-white hover:bg-slate-100/80 text-slate-600 border border-slate-200/60"
              }`}
            >
              <User className="w-4 h-4" />
              Personal Info
            </button>
            <button
              onClick={() => setActiveTab("security")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                activeTab === "security"
                  ? "bg-sky-600 text-white shadow-md shadow-sky-600/10"
                  : "bg-white hover:bg-slate-100/80 text-slate-600 border border-slate-200/60"
              }`}
            >
              <Lock className="w-4 h-4" />
              Security
            </button>
          </div>

          {/* Form Settings Content */}
          <div className="md:col-span-3">
            <Card className="border border-slate-200/80 bg-white/70 backdrop-blur-md shadow-md rounded-3xl p-6 sm:p-8">
              <CardContent className="p-0">
                {activeTab === "personal" ? (
                  /* TAB 1: PERSONAL DETAILS */
                  <form onSubmit={handleSaveProfile} className="space-y-6">
                    <div>
                      <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                        <Settings className="w-5 h-5 text-sky-600" />
                        Account Details
                      </h2>
                      <p className="text-xs text-slate-500 mt-1">
                        Update your personal settings and account parameters.
                      </p>
                    </div>

                    <hr className="border-slate-100" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-1.5">
                        <label htmlFor="name-input" className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                          Full Name
                        </label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            id="name-input"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200/80 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/15 rounded-xl text-sm font-semibold transition-all outline-none"
                            placeholder="Your full name"
                          />
                        </div>
                      </div>

                      {/* Phone input */}
                      <div className="space-y-1.5">
                        <label htmlFor="phone-input" className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                          Phone Number
                        </label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            id="phone-input"
                            type="text"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200/80 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/15 rounded-xl text-sm font-semibold transition-all outline-none"
                            placeholder="Phone number"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Email input (read-only) */}
                      <div className="space-y-1.5">
                        <label htmlFor="email-input" className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                          Email Address
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            id="email-input"
                            type="email"
                            value={user.email}
                            disabled
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-100 text-slate-500 border border-slate-200/60 rounded-xl text-sm font-semibold cursor-not-allowed outline-none"
                          />
                        </div>
                      </div>

                      {/* User ID (read-only with copy) */}
                      <div className="space-y-1.5">
                        <label htmlFor="id-input" className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                          User ID
                        </label>
                        <div className="relative flex gap-2">
                          <div className="relative flex-grow">
                            <Shield className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                              id="id-input"
                              type="text"
                              value={user.id}
                              disabled
                              className="w-full pl-10 pr-4 py-2.5 bg-slate-100 text-slate-500 border border-slate-200/60 rounded-xl text-sm font-semibold cursor-not-allowed outline-none truncate"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={handleCopyId}
                            className={`p-2.5 rounded-xl border flex items-center justify-center transition-all ${
                              isCopied
                                ? "bg-emerald-50 border-emerald-200 text-emerald-600"
                                : "bg-white border-slate-200/80 hover:bg-slate-50 text-slate-500 hover:text-slate-800"
                            }`}
                            aria-label="Copy User ID"
                          >
                            {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="pb-4" />
                  </form>
                ) : (
                  /* TAB 2: SECURITY & PASSWORD */
                  <form onSubmit={handleChangePassword} className="space-y-6">
                    <div>
                      <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                        <Key className="w-5 h-5 text-sky-600" />
                        Security Settings
                      </h2>
                      <p className="text-xs text-slate-500 mt-1">
                        Manage your password credentials and authentication status.
                      </p>
                    </div>

                    <hr className="border-slate-100" />

                    <div className="space-y-4 max-w-md">
                      {/* Current Password */}
                      <div className="space-y-1.5">
                        <label htmlFor="current-pwd" className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                          Current Password
                        </label>
                        <div className="relative">
                          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            id="current-pwd"
                            type="password"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200/80 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/15 rounded-xl text-sm font-semibold transition-all outline-none"
                            placeholder="••••••••"
                          />
                        </div>
                      </div>

                      {/* New Password */}
                      <div className="space-y-1.5">
                        <label htmlFor="new-pwd" className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                          New Password
                        </label>
                        <div className="relative">
                          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            id="new-pwd"
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200/80 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/15 rounded-xl text-sm font-semibold transition-all outline-none"
                            placeholder="••••••••"
                          />
                        </div>
                      </div>

                      {/* Confirm Password */}
                      <div className="space-y-1.5">
                        <label htmlFor="confirm-pwd" className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                          Confirm New Password
                        </label>
                        <div className="relative">
                          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                          <input
                            id="confirm-pwd"
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200/80 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/15 rounded-xl text-sm font-semibold transition-all outline-none"
                            placeholder="••••••••"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end pt-4">
                      <Button
                        type="submit"
                        isDisabled={isSaving}
                        className="px-8 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 shadow-md shadow-sky-500/10 rounded-xl transition-all h-auto"
                      >
                        {isSaving ? "Changing..." : "Change Password"}
                      </Button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
