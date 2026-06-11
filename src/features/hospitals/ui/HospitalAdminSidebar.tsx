"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, Users, Stethoscope, Building2 } from "lucide-react";

export default function HospitalAdminSidebar() {
  const pathname = usePathname();

  const links = [
    {
      name: "Overview Analytics",
      href: "/hospital/dashboard",
      icon: LayoutDashboard,
      exact: true,
    },
    {
      name: "Medical Packages & Treatments",
      href: "/hospital/dashboard/Treatments",
      icon: Package,
      exact: false,
    },
    {
      name: "Hospital Management",
      href: "/hospital/dashboard/hospital-management",
      icon: Building2,
      exact: false,
    },
    {
      name: "Patient Referrals",
      href: "/hospital/dashboard/referrals",
      icon: Users,
      exact: false,
    },
    {
      name: "Doctors Directory",
      href: "/hospital/dashboard/doctors",
      icon: Stethoscope,
      exact: false,
    },
    {
      name: "Facility Profile",
      href: "/hospital/dashboard/profile",
      icon: Building2,
      exact: false,
    },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex-shrink-0 flex-col hidden md:flex min-h-[calc(100vh-80px)]">
      <div className="flex-1 py-6 px-4 space-y-1">
        <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
          Hospital Portal
        </p>
        {links.map((link) => {
          const isActive = link.exact
            ? pathname === link.href
            : pathname.startsWith(link.href);
          const Icon = link.icon;

          return (
            <Link
              key={link.name}
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors ${
                isActive
                  ? "bg-primary-50 text-primary-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              <Icon size={18} className={isActive ? "text-primary-600" : "text-gray-400"} />
              {link.name}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
