"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { HOSPITALS } from '@/data/mockHospitals';
import { MapPin, Award, Star, ArrowRight, Building, CheckCircle, ShieldCheck, CreditCard, Languages, FileText, Upload } from 'lucide-react';
import { useAuthStore } from '@/stores';

export default function HospitalsPage() {
  const { isAuthenticated, user } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const hasHospitalDashboardPerm = isAuthenticated && user?.permissions?.includes("HOSPITAL_DASHBOARD");
  return (
    <div className="bg-gray-50 min-h-screen pb-12">
      
      {/* Ecosystem Hero Section */}
      <div className="bg-white border-b border-gray-200 pt-16 pb-12">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Hospitals & Facilitators</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Connecting world-class NABH/JCI accredited hospitals with a global network of patients, facilitators, and insurers through a unified digital platform.
            </p>
            <div className="flex justify-center gap-4">
              {mounted && hasHospitalDashboardPerm ? (
                <Link href="/hospital/dashboard" className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-8 rounded-lg transition-colors shadow-lg flex items-center gap-2">
                   <Building size={18} /> Go to Dashboard
                </Link>
              ) : (
                <Link href="/login/hospital" className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-8 rounded-lg transition-colors shadow-lg flex items-center gap-2">
                   <Building size={18} /> Hospital Login
                </Link>
              )}
            </div>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Hospital List Section */}
        <div className="mb-16">
          <div className="flex justify-between items-end mb-8">
             <div>
                <h2 className="text-2xl font-bold text-gray-900">Partner Hospitals</h2>
                <p className="text-gray-500">Explore our network of accredited centers of excellence.</p>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {HOSPITALS.map((hospital) => (
              <div key={hospital.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col group">
                {/* Image Section */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={hospital.image} 
                    alt={hospital.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold text-gray-800 flex items-center gap-1 shadow-sm">
                    <Star size={12} className="text-yellow-500 fill-current" /> {hospital.rating}
                  </div>
                </div>
                
                {/* Content Section */}
                <div className="p-6 flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-900 line-clamp-1" title={hospital.name}>{hospital.name}</h3>
                  </div>
                  
                  <div className="flex items-center text-gray-500 text-sm mb-4">
                    <MapPin size={14} className="mr-1 shrink-0" />
                    <span className="truncate">{hospital.location}</span>
                  </div>

                  <div className="mb-2">
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-2">Top Specialties</p>
                    <div className="flex flex-wrap gap-2">
                      {hospital.specialties.slice(0, 3).map(spec => (
                        <span key={spec} className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-medium border border-blue-100">
                          {spec}
                        </span>
                      ))}
                      {hospital.specialties.length > 3 && (
                        <span className="text-xs text-gray-400 py-1 font-medium">+{hospital.specialties.length - 3}</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer Section */}
                <div className="bg-gray-50 p-6 border-t border-gray-100 mt-auto">
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex gap-3">
                      {hospital.accreditations.map(acc => (
                        <div key={acc} className="flex items-center gap-1 text-xs text-green-700 font-medium">
                          <Award size={12} />
                          {acc}
                        </div>
                      ))}
                    </div>
                    <span className="text-xs text-gray-400">Est. {hospital.established}</span>
                  </div>

                  <div className="flex gap-3">
                     <Link href={`/hospitals/${hospital.id}`} className="flex-1 flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm">
                        Details <ArrowRight size={14} />
                     </Link>
                     <Link href={`/hospitals/${hospital.id}`} className="flex-1 flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold py-2 px-4 rounded-lg transition-colors text-sm">
                        Doctors
                     </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* B2B / Partner Solutions Section */}
        <div className="bg-gray-900 rounded-2xl p-8 md:p-12 text-white">
          <div className="text-center mb-12">
             <h2 className="text-3xl font-bold mb-4">Partner Solutions Infrastructure</h2>
             <p className="text-gray-400 max-w-2xl mx-auto">
               We provide a comprehensive digital backbone for hospitals and facilitators to manage international patients seamlessly.
             </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {/* 1. Onboarding */}
             <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-primary-500 transition-colors">
                <div className="bg-primary-900/50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                   <Upload className="text-primary-400 h-6 w-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">Hospital Onboarding</h3>
                <p className="text-gray-400 text-sm">
                  Rapid digital onboarding process for hospitals to list specialties, doctors, and packages. API integration for real-time OPD slot management.
                </p>
             </div>

             {/* 2. Compliance */}
             <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-primary-500 transition-colors">
                <div className="bg-green-900/50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                   <CheckCircle className="text-green-400 h-6 w-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">Compliance Workflow</h3>
                <p className="text-gray-400 text-sm">
                   Automated JCI/NABH documentation checks. Integrated FRRO (C-Form) reporting to ensure full legal compliance for every international patient.
                </p>
             </div>

             {/* 3. Security */}
             <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-primary-500 transition-colors">
                <div className="bg-blue-900/50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                   <ShieldCheck className="text-blue-400 h-6 w-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">Data Security & Reporting</h3>
                <p className="text-gray-400 text-sm">
                   HIPAA & GDPR compliant data storage. End-to-end encrypted medical record sharing between facilitators, hospitals, and patients.
                </p>
             </div>

             {/* 4. Payments */}
             <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-primary-500 transition-colors">
                <div className="bg-purple-900/50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                   <CreditCard className="text-purple-400 h-6 w-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">Intl. Payment Gateway</h3>
                <p className="text-gray-400 text-sm">
                   Seamless multi-currency payment processing. No manual intervention required for advance payments or final settlements.
                </p>
             </div>

             {/* 5. Translators */}
             <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-primary-500 transition-colors">
                <div className="bg-orange-900/50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                   <Languages className="text-orange-400 h-6 w-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">Google Translators</h3>
                <p className="text-gray-400 text-sm">
                   Integrated Google Cloud Translation API for real-time chat translation between patients and hospital staff in 100+ languages.
                </p>
             </div>

             {/* 6. Insurance */}
             <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:border-primary-500 transition-colors">
                <div className="bg-red-900/50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                   <FileText className="text-red-400 h-6 w-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">Insurance Integration</h3>
                <p className="text-gray-400 text-sm">
                   Direct API connection with major global insurance providers (Cigna, Bupa, Aetna) for swift pre-authorization and cashless claims.
                </p>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}
