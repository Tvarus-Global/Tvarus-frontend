"use client";

import React from "react";
import HospitalTreatmentPackagesView from "@/features/treatments/ui/HospitalTreatmentPackagesView";

export default function HospitalTreatmentsPage() {
  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Medical Packages & Treatments
        </h1>
        <p className="text-gray-500">
          Manage your hospital's specific treatment packages, pricing, and inclusions.
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <HospitalTreatmentPackagesView />
      </div>
    </div>
  );
}
