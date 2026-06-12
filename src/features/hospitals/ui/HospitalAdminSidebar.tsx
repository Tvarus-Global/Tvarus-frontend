"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, Users, Stethoscope, Building2, Menu, X, Expand, Shrink } from "lucide-react";

export default function HospitalAdminSidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    const container = document.getElementById("dashboard-layout-container");
    if (!document.fullscreenElement) {
      container?.requestFullscreen().catch((err) => console.error(err));
    } else {
      document.exitFullscreen().catch((err) => console.error(err));
    }
  };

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
    <>
      {/* Mobile Header Toggle */}
      <div className="md:hidden flex items-center justify-between bg-white border-b border-gray-200 px-4 py-3">
        <span className="font-semibold text-gray-700">Hospital Portal</span>
        <button 
          onClick={() => setIsOpen(true)}
          className="text-gray-500 hover:text-gray-700 focus:outline-none"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 md:z-40 w-64 bg-white border-r border-gray-200 flex-shrink-0 flex-col transform transition-transform duration-200 ease-in-out md:relative md:translate-x-0 flex ${isOpen ? 'translate-x-0' : '-translate-x-full'} min-h-screen md:min-h-[calc(100vh-80px)]`}>
        <div className="flex-1 py-6 px-4 flex flex-col h-full overflow-hidden">
          <div className="flex-1 space-y-1 overflow-y-auto">
            <div className="flex items-center justify-between mb-6 px-3">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Hospital Portal
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleFullscreen}
                  className="text-gray-400 hover:text-gray-700 transition-colors hidden md:block"
                  title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
                >
                  {isFullscreen ? <Shrink size={16} /> : <Expand size={16} />}
                </button>
                <button 
                  className="md:hidden text-gray-500 hover:text-gray-700"
                  onClick={() => setIsOpen(false)}
                >
                  <X size={20} />
                </button>
              </div>
            </div>

          {links.map((link) => {
            const isActive = link.exact
              ? pathname === link.href
              : pathname.startsWith(link.href);
            const Icon = link.icon;

            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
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
        </div>
      </aside>
    </>
  );
}
