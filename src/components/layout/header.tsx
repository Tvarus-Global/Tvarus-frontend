"use client";

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, Phone, HeartPulse, LogIn, LogOut, User } from 'lucide-react';
import { useAuthStore } from '@/stores';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  
  const { user, isAuthenticated, logout } = useAuthStore();
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    router.push('/');
  };

  const getDashboardPath = () => {
    const permissions = user?.permissions || [];
    if (permissions.includes("TVARUS_DASHBOARD")) return "/tvarus/dashboard";
    if (permissions.includes("HOSPITAL_DASHBOARD")) return "/hospital/dashboard";

    switch (user?.role) {
      case 'doctor': return '/doctor-dashboard';
      case 'hospital': return '/hospital/dashboard';
      case 'patient': return '/patient-dashboard';
      case 'tvarus': return '/tvarus/dashboard';
      default: return '/';
    }
  };

  const isDashboardRoute = pathname.startsWith('/tvarus/') || pathname.startsWith('/hospital/');

  const getDashboardTitle = () => {
    if (pathname.startsWith('/tvarus/')) return 'Admin Dashboard';
    if (pathname.startsWith('/hospital/')) return 'Hospital Dashboard';
    return null;
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Treatments', path: '/treatments' },
    { name: 'Hospitals', path: '/hospitals' },
    { name: 'Doctors', path: '/doctors', protected: true, role: 'doctor' },
    { name: 'Patient Services', path: '/patient-services', protected: true, role: 'patient' },
    { name: 'Resources', path: '/resources' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        
        {/* Desktop Layout */}
        <div className="hidden md:block py-4">
          <div className={`flex justify-between items-center relative ${!isDashboardRoute ? 'mb-4' : ''}`}>
            <Link href="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-sky-600 p-2 rounded-lg">
                <HeartPulse className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="font-bold text-2xl text-slate-900 tracking-tight">TVARUS GLOBAL</span>
                <span className="block text-[10px] text-slate-500 uppercase tracking-widest -mt-1">India</span>
              </div>
            </Link>

            {isDashboardRoute && (
              <div className="absolute left-1/2 -translate-x-1/2 font-bold text-xl text-slate-800">
                {getDashboardTitle()}
              </div>
            )}

            <div className="flex items-center gap-4">
              <a
                href="tel:+918130774322"
                className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm"
              >
                <Phone size={16} />
                <span>24/7 Helpline</span>
              </a>
              
              {isAuthenticated ? (
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 bg-sky-50 hover:bg-sky-100 text-sky-700 px-4 py-2.5 rounded-full text-sm font-semibold transition-all border border-sky-200"
                  >
                    <User size={16} />
                    <span>{user?.name}</span>
                  </button>
                  
                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-slate-200 py-2 z-50">
                      <Link
                        href={getDashboardPath()}
                        onClick={() => setShowUserMenu(false)}
                        className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                      >
                        Dashboard
                      </Link>
                      <Link
                        href="/profile"
                        onClick={() => setShowUserMenu(false)}
                        className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                      >
                        View Profile
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 flex items-center gap-2"
                      >
                        <LogOut size={14} />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/login"
                  className="flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-4 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm"
                >
                  <LogIn size={16} />
                  <span>Login</span>
                </Link>
              )}
            </div>
          </div>

          {!isDashboardRoute && (
            <div className="border-t border-slate-100 pt-2">
              <div className="flex justify-start items-center space-x-1 lg:space-x-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.path}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors text-center whitespace-nowrap ${
                      isActive(link.path)
                        ? 'text-sky-700 bg-sky-50'
                        : 'text-slate-600 hover:text-sky-600 hover:bg-sky-50'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Mobile Layout */}
        <div className="flex md:hidden justify-between items-center h-20 relative">
          <div className="flex items-center z-10">
            <Link href="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-sky-600 p-2 rounded-lg">
                <HeartPulse className="h-6 w-6 text-white" />
              </div>
            </Link>
          </div>

          {isDashboardRoute && (
            <div className="absolute left-1/2 -translate-x-1/2 font-bold text-sm sm:text-base text-slate-800 whitespace-nowrap text-center">
              {getDashboardTitle()}
            </div>
          )}

          <div className="flex items-center gap-3 z-10">
            {isAuthenticated && (
              <Link
                href={getDashboardPath()}
                className="p-2 text-sky-600 hover:bg-sky-50 rounded-lg"
              >
                <User size={20} />
              </Link>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-600 hover:text-slate-900 focus:outline-none border border-slate-100"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {!isDashboardRoute && navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium text-center ${
                  isActive(link.path)
                    ? 'text-sky-700 bg-sky-50'
                    : 'text-slate-600 hover:text-sky-600 hover:bg-sky-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="tel:+918130774322"
              className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-sm mt-4 mx-3"
            >
              <Phone size={16} />
              <span>24/7 Helpline</span>
            </a>
            
            {isAuthenticated ? (
              <>
                <Link
                  href={getDashboardPath()}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 bg-sky-50 text-sky-700 px-4 py-2 rounded-lg text-sm font-semibold transition-all mx-3 mt-2"
                >
                  <User size={16} />
                  <span>{user?.name} Dashboard</span>
                </Link>
                <Link
                  href="/profile"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 bg-slate-50 text-slate-700 px-4 py-2 rounded-lg text-sm font-semibold transition-all mx-3 mt-2"
                >
                  <User size={16} />
                  <span>View Profile</span>
                </Link>
                <button
                  onClick={() => { handleLogout(); setIsOpen(false); }}
                  className="w-full flex items-center justify-center gap-2 bg-rose-50 text-rose-600 px-4 py-2 rounded-lg text-sm font-semibold transition-all mx-3 mt-2 mb-2"
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-sm mt-4 mx-3 mb-2"
              >
                <LogIn size={16} />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
