"use client";

import React, { useState } from "react";
import TreatmentCategoriesView from "@/features/treatments/ui/TreatmentCategoriesView";
import TreatmentSubCategoriesView from "@/features/treatments/ui/TreatmentSubCategoriesView";

export default function TreatmentsDashboardPage() {
  const [activeTab, setActiveTab] = useState<"categories" | "subcategories">("categories");

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Treatments Management
        </h1>
        <p className="text-gray-500">
          Manage treatment categories and their respective sub-categories (procedures).
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Tabs */}
        <div className="flex border-b border-gray-200 px-4 pt-4 overflow-x-auto hide-scrollbar">
          <button
            onClick={() => setActiveTab("categories")}
            className={`px-4 py-2 text-xs md:px-6 md:py-3 font-medium md:text-sm transition-colors border-b-2 whitespace-nowrap ${
              activeTab === "categories"
                ? "border-primary-600 text-primary-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            Treatment Categories
          </button>
          <button
            onClick={() => setActiveTab("subcategories")}
            className={`px-4 py-2 text-xs md:px-6 md:py-3 font-medium md:text-sm transition-colors border-b-2 whitespace-nowrap ${
              activeTab === "subcategories"
                ? "border-primary-600 text-primary-600"
                : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
            }`}
          >
            Treatment Sub-Categories
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === "categories" && <TreatmentCategoriesView />}
          {activeTab === "subcategories" && <TreatmentSubCategoriesView />}
        </div>
      </div>
    </div>
  );
}
