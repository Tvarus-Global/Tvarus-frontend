"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Building2, Stethoscope, ArrowLeft } from "lucide-react";
import { Logo } from "@/components/ui/logo";

export default function RoleSelectionPage() {
  const router = useRouter();

  const roles = [
    {
      id: "patient",
      title: "Patient",
      description: "Access your medical records, test results, and book appointments globally.",
      icon: User,
      href: "/login/patient",
      iconClass: "bg-sky-50 text-sky-600",
      borderClass: "border-slate-200 hover:border-sky-500",
    },
    {
      id: "doctor",
      title: "Doctor",
      description: "Manage your practice, view patient history, and conduct teleconsultations.",
      icon: Stethoscope,
      href: "/login/doctor",
      iconClass: "bg-emerald-50 text-emerald-600",
      borderClass: "border-slate-200 hover:border-emerald-500",
    },
    {
      id: "hospital",
      title: "Hospital",
      description: "Streamline facility operations, manage staff, and handle patient admissions.",
      icon: Building2,
      href: "/login/hospital",
      iconClass: "bg-indigo-50 text-indigo-600",
      borderClass: "border-slate-200 hover:border-indigo-500",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 relative">
      <div className="absolute top-6 left-6 md:top-10 md:left-10 animate-in fade-in duration-500">
        <button 
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-sky-600 transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} />
          Go Back
        </button>
      </div>
      
      <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">Welcome to TVARUS</h1>
        <p className="text-slate-500 max-w-md mx-auto text-lg">
          Please select your account type to access the appropriate portal.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
        {roles.map((role) => (
          <Link key={role.id} href={role.href} className="group block h-full">
            <div className={`flex flex-col items-center text-center p-8 rounded-3xl border-2 transition-all duration-300 bg-white hover:shadow-xl hover:-translate-y-1 h-full ${role.borderClass}`}>
              <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${role.iconClass}`}>
                <role.icon size={36} strokeWidth={1.5} />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">{role.title}</h2>
              <p className="text-slate-500 leading-relaxed">{role.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
