"use client";

import React, { useState } from "react";
import { Plus, Loader2, Edit2, Trash2, X } from "lucide-react";
import { useTreatmentPackages, useDeleteTreatmentPackage } from "../hooks/useTreatmentPackages";
import { useAuthStore } from "@/stores";
import AddTreatmentPackageModal from "./AddTreatmentPackageModal";

export default function HospitalTreatmentPackagesView() {
  const { user } = useAuthStore();
  // Assuming user.id corresponds to the hospitalId for a hospital user.
  // In a real app, this might be user.hospitalId
  const hospitalId = user?.id || "";

  const { data, isLoading, error } = useTreatmentPackages({ hospitalId });
  const deleteMutation = useDeleteTreatmentPackage();
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<any>(null);
  const [viewingPackage, setViewingPackage] = useState<any>(null);

  const packages = data?.data || [];

  const handleEdit = (pkg: any) => {
    setSelectedPackage(pkg);
    setIsAddModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this treatment package?")) {
      deleteMutation.mutate(id);
    }
  };

  const handleCloseModal = () => {
    setIsAddModalOpen(false);
    setSelectedPackage(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-lg font-semibold text-gray-900">Your Treatment Packages</h2>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors w-full sm:w-auto"
        >
          <Plus size={18} />
          <span>Add Package</span>
        </button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
        </div>
      ) : error ? (
        <div className="text-center py-12 text-red-500">
          Failed to load treatment packages. Please try again.
        </div>
      ) : packages.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-gray-500">No treatment packages found. Click "Add Package" to create one.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg: any) => (
            <div 
              key={pkg.id} 
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-primary-200 transition-all duration-300 flex flex-col h-full group cursor-pointer"
              onClick={() => setViewingPackage(pkg)}
            >
              
              {/* Header: Title and Price */}
              <div className="p-5 border-b border-gray-100 bg-gradient-to-br from-white to-gray-50/50">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-primary-600 transition-colors pr-2">
                    {pkg.name}
                  </h3>
                  <span
                    className={`shrink-0 px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold rounded-full ${
                      pkg.status === "ACTIVE"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {pkg.status}
                  </span>
                </div>
                
                <div className="flex items-baseline gap-1 mt-2">
                  <span className="text-sm font-semibold text-gray-500">Starting from</span>
                  <span className="text-2xl font-black text-gray-900">${pkg.price.toLocaleString()}</span>
                </div>
              </div>
              
              {/* Body: Details */}
              <div className="p-5 flex-1 flex flex-col gap-4">
                
                {/* Duration */}
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="font-medium text-gray-800">{pkg.stayDuration}</span>
                </div>

                {/* Surgeon Info */}
                {pkg.leadSurgeonName && (
                  <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3 border border-gray-100">
                    {pkg.leadSurgeonPhoto ? (
                      <img src={pkg.leadSurgeonPhoto} alt={pkg.leadSurgeonName} className="w-10 h-10 rounded-full object-cover border border-gray-200" />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center shrink-0">
                        <span className="text-primary-700 font-bold text-sm">
                          {pkg.leadSurgeonName.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <div>
                      <p className="text-xs font-semibold text-primary-600 uppercase tracking-wider mb-0.5">Lead Surgeon</p>
                      <p className="text-sm font-bold text-gray-900 leading-none">{pkg.leadSurgeonName}</p>
                      <p className="text-xs text-gray-500 mt-1">{pkg.leadSurgeonSpecialty}</p>
                    </div>
                  </div>
                )}

                {/* Inclusions */}
                {pkg.inclusions && pkg.inclusions.length > 0 && (
                  <div className="mt-2">
                    <p className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2">Package Includes</p>
                    <ul className="space-y-2">
                      {pkg.inclusions.slice(0, 3).map((inclusion: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                          <svg className="w-4 h-4 text-green-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="line-clamp-1">{inclusion}</span>
                        </li>
                      ))}
                      {pkg.inclusions.length > 3 && (
                        <li className="text-xs text-gray-400 font-medium pl-6">
                          +{pkg.inclusions.length - 3} more inclusions
                        </li>
                      )}
                    </ul>
                  </div>
                )}
              </div>

              {/* Footer Actions */}
              <div className="p-4 border-t border-gray-100 flex items-center justify-between bg-gray-50/50 mt-auto">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(pkg.id);
                  }}
                  className="text-red-600 hover:text-red-800 flex items-center gap-1.5 text-sm font-bold transition-colors px-3 py-2 rounded-lg hover:bg-red-50"
                >
                  <Trash2 size={18} /> Delete
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleEdit(pkg);
                  }}
                  className="text-primary-600 hover:text-primary-800 flex items-center gap-1.5 text-sm font-bold transition-colors bg-primary-50 hover:bg-primary-100 px-5 py-2 rounded-lg"
                >
                  <Edit2 size={16} /> Edit Package
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {isAddModalOpen && (
        <AddTreatmentPackageModal
          onClose={handleCloseModal}
          packageToEdit={selectedPackage}
          hospitalId={hospitalId}
        />
      )}

      {/* View Details Modal */}
      {viewingPackage && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50 shrink-0">
              <h3 className="text-xl font-bold text-gray-900">Package Details</h3>
              <button onClick={() => setViewingPackage(null)} className="text-gray-400 hover:text-gray-600 bg-white hover:bg-gray-100 rounded-full p-2 transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-6 overflow-y-auto">
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Package Name</label>
                <p className="text-gray-900 font-medium mt-1 text-xl">{viewingPackage.name}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Starting Price</label>
                  <p className="text-primary-700 mt-1 font-bold bg-primary-50 px-3 py-1.5 rounded-lg inline-block text-lg border border-primary-100">
                    ${viewingPackage.price.toLocaleString()}
                  </p>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</label>
                  <div className="mt-1">
                    <span className={`px-3 py-1.5 text-xs uppercase tracking-wider font-bold rounded-lg border inline-block ${viewingPackage.status === "ACTIVE" ? "bg-green-50 border-green-200 text-green-700" : "bg-gray-50 border-gray-200 text-gray-600"}`}>
                      {viewingPackage.status}
                    </span>
                  </div>
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Stay Duration</label>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="font-medium text-gray-800">{viewingPackage.stayDuration}</span>
                </div>
              </div>
              {viewingPackage.leadSurgeonName && (
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Lead Surgeon</label>
                  <div className="flex items-center gap-4 bg-gray-50 rounded-xl p-4 border border-gray-100 w-fit">
                    {viewingPackage.leadSurgeonPhoto ? (
                      <img src={viewingPackage.leadSurgeonPhoto} alt={viewingPackage.leadSurgeonName} className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm" />
                    ) : (
                      <div className="w-14 h-14 rounded-full bg-primary-100 flex items-center justify-center shrink-0 border-2 border-white shadow-sm">
                        <span className="text-primary-700 font-bold text-xl">
                          {viewingPackage.leadSurgeonName.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <div>
                      <p className="text-base font-bold text-gray-900 leading-none">{viewingPackage.leadSurgeonName}</p>
                      <p className="text-sm text-gray-500 mt-1">{viewingPackage.leadSurgeonSpecialty}</p>
                    </div>
                  </div>
                </div>
              )}
              {viewingPackage.inclusions && viewingPackage.inclusions.length > 0 && (
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">All Package Inclusions</label>
                  <ul className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                    {viewingPackage.inclusions.map((inclusion: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-gray-700 font-medium">
                        <svg className="w-5 h-5 text-green-500 shrink-0 mt-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="leading-relaxed">{inclusion}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <div className="p-6 border-t border-gray-100 flex justify-end gap-3 bg-gray-50/50 shrink-0">
              <button onClick={() => setViewingPackage(null)} className="px-5 py-2.5 text-gray-700 font-medium hover:bg-gray-200 bg-gray-100 rounded-xl transition-colors">
                Close
              </button>
              <button 
                onClick={() => {
                  setViewingPackage(null);
                  handleEdit(viewingPackage);
                }} 
                className="px-5 py-2.5 text-white font-medium bg-primary-600 hover:bg-primary-700 rounded-xl transition-colors flex items-center gap-2"
              >
                <Edit2 size={18} /> Edit Package
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
