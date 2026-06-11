"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useAuthStore } from "@/stores";
import { Button, Spinner } from "@heroui/react";
import { HeartPulse, Stethoscope, Building, ShieldCheck } from "lucide-react";
import type { User, UserRole } from "@/types";
import { toast } from "sonner";

// ============================================
// Google OAuth Client Callback & Role Selection
// ============================================

function CallbackHandler() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);

  const email = searchParams.get("email");
  const name = searchParams.get("name");
  const avatar = searchParams.get("avatar") || "";
  const id = searchParams.get("id");
  const token = searchParams.get("token");

  const [step, setStep] = useState<"loading" | "role-selection">("loading");
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!email || !name || !id || !token) {
      console.error("Missing expected oauth query parameters");
      router.push("/login/patient?error=invalid_callback_params");
      return;
    }

    // Check if user credentials and role already exist in storage
    if (typeof window !== "undefined") {
      const stored =
        sessionStorage.getItem("tvarus-auth-storage") ||
        localStorage.getItem("tvarus-auth-storage");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          const savedUser = parsed?.state?.user;
          if (savedUser && savedUser.email === email && savedUser.role) {
            // User already has a role. Direct sign in and bypass selection
            setUser(savedUser);
            toast.success("Logged in successfully!");
            router.push("/");
            return;
          }
        } catch (e) {
          console.error("Failed parsing existing storage:", e);
        }
      }
    }
    
    // Set step asynchronously to satisfy linter rule preventing cascading renders
    const timer = setTimeout(() => {
      setStep("role-selection");
    }, 0);
    return () => clearTimeout(timer);
  }, [email, name, id, token, router, setUser]);

  const handleConfirmRole = () => {
    if (!selectedRole || !email || !name || !id || !token) return;
    setIsSubmitting(true);

    const newUser: User & { token: string } = {
      id,
      email,
      name,
      avatar,
      role: selectedRole,
      token,
    };

    // Commit User to store (persisted in Zustand storage)
    setUser(newUser);
    toast.success("Account activated successfully!");

    // Dynamic redirect after animation
    setTimeout(() => {
      router.push("/");
    }, 800);
  };

  if (step === "loading" || isSubmitting) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4">
        <Spinner size="lg" className="mb-4 text-blue-600" />
        <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2 animate-pulse">
          {isSubmitting ? "Finalizing Account Setup..." : "Authenticating with Google..."}
        </h2>
        <p className="text-muted text-xs sm:text-sm max-w-xs mx-auto">
          {isSubmitting
            ? "Syncing credentials and preparing your dashboard..."
            : "Processing Google OAuth authorization request..."}
        </p>
      </div>
    );
  }

  // Predefined configuration for the roles selection
  const rolesList = [
    {
      id: "patient" as UserRole,
      title: "Patient",
      icon: HeartPulse,
      color: "text-rose-500 bg-rose-500/10 border-rose-500/20",
      bgHover: "hover:border-rose-500/50 hover:bg-rose-500/[0.01]",
      activeBorder: "border-rose-500 bg-rose-500/[0.03] shadow-md shadow-rose-500/5",
      desc: "Consult top doctors, request medical package quotes, and manage your health travel files.",
    },
    {
      id: "doctor" as UserRole,
      title: "Doctor",
      icon: Stethoscope,
      color: "text-blue-500 bg-blue-500/10 border-blue-500/20",
      bgHover: "hover:border-blue-500/50 hover:bg-blue-500/[0.01]",
      activeBorder: "border-blue-500 bg-blue-500/[0.03] shadow-md shadow-blue-500/5",
      desc: "Manage second opinions, schedule consults, and review cases for international patients.",
    },
    {
      id: "hospital" as UserRole,
      title: "Hospital Representative",
      icon: Building,
      color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
      bgHover: "hover:border-emerald-500/50 hover:bg-emerald-500/[0.01]",
      activeBorder: "border-emerald-500 bg-emerald-500/[0.03] shadow-md shadow-emerald-500/5",
      desc: "Manage facility details, treatment rates, and coordinate incoming patient cases.",
    },
  ];

  return (
    <div className="max-w-3xl w-full mx-auto py-10 px-4 animate-scale-in">
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
          Create Your Profile
        </h1>
        <p className="text-muted text-sm sm:text-base max-w-lg mx-auto">
          Welcome, <span className="font-semibold text-foreground">{name}</span>! Select your account type to customize your TVARUS experience.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {rolesList.map((role) => {
          const Icon = role.icon;
          const isSelected = selectedRole === role.id;
          return (
            <div
              key={role.id}
              onClick={() => setSelectedRole(role.id)}
              className={`p-6 flex flex-row items-start gap-4 cursor-pointer transition-all duration-300 border-2 bg-card rounded-2xl ${
                isSelected ? role.activeBorder : `border-border/60 ${role.bgHover}`
              }`}
            >
              <div className={`p-3 rounded-xl border shrink-0 ${role.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div className="text-left flex-grow">
                <h3 className="text-lg font-bold text-card-foreground mb-1">
                  {role.title}
                </h3>
                <p className="text-xs text-muted leading-relaxed">
                  {role.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-center">
        <Button
          size="lg"
          variant="primary"
          className="px-12 py-6 font-semibold shadow-lg shadow-blue-500/20 bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 rounded-xl"
          isDisabled={!selectedRole}
          onPress={handleConfirmRole}
        >
          Activate Account & Enter Dashboard
        </Button>
      </div>
    </div>
  );
}

export default function OAuthCallbackPage() {
  return (
    <main className="flex-grow flex items-center justify-center min-h-[85vh] py-8">
      <Suspense
        fallback={
          <div className="flex flex-col items-center justify-center">
            <Spinner size="lg" className="text-blue-600" />
            <p className="text-muted mt-4">Initializing callback...</p>
          </div>
        }
      >
        <CallbackHandler />
      </Suspense>
    </main>
  );
}
