"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Plus, Users, UserPlus, Building, Loader2, MapPin, Mail, Phone, Award } from "lucide-react";
import { adminService } from "../service/admin.service";
import { useAuthStore } from "@/stores";
import AddHospitalModal from "./AddHospitalModal";
import InviteMemberModal from "./InviteMemberModal";
import TeamMembersListModal from "./TeamMembersListModal";

export default function AdminHospitalsView() {
  const [hospitals, setHospitals] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [inviteModalState, setInviteModalState] = useState<{ isOpen: boolean; hospitalId: string | null; hospitalName: string }>({
    isOpen: false,
    hospitalId: null,
    hospitalName: "",
  });
  const [membersModalState, setMembersModalState] = useState<{ isOpen: boolean; hospitalId: string | null; hospitalName: string }>({
    isOpen: false,
    hospitalId: null,
    hospitalName: "",
  });

  const fetchHospitals = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await adminService.getHospitals();
      setHospitals(response.data || []);
    } catch (err: any) {
      console.error("Failed to fetch hospitals:", err);
      setError("Failed to load hospitals. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHospitals();
  }, []);

  return (
    <div className="bg-gray-50 flex-1 pb-12">
      <div className="bg-white border-b border-gray-200 pt-6 pb-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Building className="text-primary-600" size={32} />
              Hospital Management
            </h1>
            <p className="text-gray-500 mt-2">Manage partner hospitals, update details, and invite administrative staff.</p>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2.5 px-5 rounded-lg transition-colors flex items-center gap-2 shadow-sm"
          >
            <Plus size={20} /> Add Hospital
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-10 h-10 text-primary-600 animate-spin mb-4" />
            <p className="text-gray-500 font-medium">Loading hospitals...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 text-red-700 p-6 rounded-xl flex flex-col items-center justify-center py-12">
            <p className="font-semibold mb-4 text-lg">{error}</p>
            <button
              onClick={fetchHospitals}
              className="bg-red-100 hover:bg-red-200 text-red-800 font-medium py-2 px-6 rounded-lg transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : hospitals.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center flex flex-col items-center">
            <div className="bg-gray-100 p-4 rounded-full mb-4">
              <Building className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Hospitals Found</h3>
            <p className="text-gray-500 mb-6 max-w-md">There are no partner hospitals registered yet. Click the button below to add your first hospital.</p>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="bg-primary-50 text-primary-700 hover:bg-primary-100 font-semibold py-2.5 px-6 rounded-lg transition-colors flex items-center gap-2"
            >
              <Plus size={20} /> Add Hospital
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hospitals.map((hospital) => (
              <div key={hospital.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                <div className="p-6 flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-900 line-clamp-1" title={hospital.name}>
                      {hospital.name}
                    </h3>
                    <span
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${
                        hospital.status === "ACTIVE"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                          : "bg-gray-50 text-gray-700 border-gray-200"
                      }`}
                    >
                      {hospital.status || "UNKNOWN"}
                    </span>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-sm text-gray-600 gap-3">
                      <Mail size={16} className="text-gray-400 shrink-0" />
                      <span className="truncate">{hospital.email}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 gap-3">
                      <Phone size={16} className="text-gray-400 shrink-0" />
                      <span>{hospital.phoneNumber}</span>
                    </div>
                    {hospital.certificateName && (
                      <div className="flex items-center text-sm text-gray-600 gap-3">
                        <Award size={16} className="text-gray-400 shrink-0" />
                        <span className="truncate" title={hospital.certificateName}>Cert: {hospital.certificateName}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-gray-50 p-4 border-t border-gray-100 grid grid-cols-2 gap-3 mt-auto">
                  <button
                    onClick={() => setMembersModalState({ isOpen: true, hospitalId: hospital.id, hospitalName: hospital.name })}
                    className="flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium py-2 px-3 rounded-lg transition-colors text-sm shadow-sm"
                  >
                    <Users size={16} /> Members
                  </button>
                  <button
                    onClick={() => setInviteModalState({ isOpen: true, hospitalId: hospital.id, hospitalName: hospital.name })}
                    className="flex items-center justify-center gap-2 bg-sky-50 border border-sky-200 text-sky-700 hover:bg-sky-100 font-medium py-2 px-3 rounded-lg transition-colors text-sm shadow-sm"
                  >
                    <UserPlus size={16} /> Invite
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <AddHospitalModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSuccess={fetchHospitals}
      />

      <InviteMemberModal
        isOpen={inviteModalState.isOpen}
        onClose={() => setInviteModalState({ isOpen: false, hospitalId: null, hospitalName: "" })}
        hospitalId={inviteModalState.hospitalId}
        hospitalName={inviteModalState.hospitalName}
        onSuccess={() => {
          // Could optionally show a toast or refresh members if we were showing them
        }}
      />

      <TeamMembersListModal
        isOpen={membersModalState.isOpen}
        onClose={() => setMembersModalState({ isOpen: false, hospitalId: null, hospitalName: "" })}
        hospitalId={membersModalState.hospitalId}
        hospitalName={membersModalState.hospitalName}
      />
    </div>
  );
}
