"use client";

import React, { useState } from "react";
import { Plus, Loader2, Edit2, ChevronDown, X } from "lucide-react";
import { useTreatmentSubCategories } from "../hooks/useTreatmentSubCategories";
import { useTreatmentCategories } from "../hooks/useTreatmentCategories";
import AddTreatmentSubCategoryModal from "./AddTreatmentSubCategoryModal";

export default function TreatmentSubCategoriesView() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");
  const { data: categoriesData } = useTreatmentCategories();
  
  const { data, isLoading, error } = useTreatmentSubCategories(
    selectedCategoryId || undefined
  );
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedSubCategory, setSelectedSubCategory] = useState<any>(null);
  const [viewingSubCategory, setViewingSubCategory] = useState<any>(null);

  const categories = categoriesData?.data || [];
  const subCategories = data?.data || [];

  const handleEdit = (subCategory: any) => {
    setSelectedSubCategory(subCategory);
    setIsAddModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsAddModalOpen(false);
    setSelectedSubCategory(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div className="flex items-center gap-3 relative">
          <h2 className="text-lg font-semibold text-gray-900">Sub-Categories</h2>
          <div className="relative">
            <select
              value={selectedCategoryId}
              onChange={(e) => setSelectedCategoryId(e.target.value)}
              className="appearance-none border-gray-300 rounded-lg text-sm focus:ring-primary-500 focus:border-primary-500 py-2 pl-3 pr-10 min-w-[160px]"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center justify-center gap-1 md:gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors w-full sm:w-auto text-sm md:text-base whitespace-nowrap"
        >
          <Plus size={16} className="md:w-[18px] md:h-[18px]" />
          <span>Add Sub-Category</span>
        </button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
        </div>
      ) : error ? (
        <div className="text-center py-12 text-red-500">
          Failed to load treatment sub-categories. Please try again.
        </div>
      ) : subCategories.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-gray-500">No treatment sub-categories found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subCategories.map((subCategory: any) => {
            const category = categories.find((c: any) => c.id === subCategory.categoryId);
            return (
              <div 
                key={subCategory.id} 
                className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg hover:border-primary-200 transition-all duration-300 flex flex-col h-full group cursor-pointer"
                onClick={() => setViewingSubCategory(subCategory)}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors">{subCategory.name}</h3>
                  <span
                    className={`px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold rounded-full ${
                      subCategory.status === "ACTIVE"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {subCategory.status}
                  </span>
                </div>
                <div className="mb-3">
                  <span className="inline-block bg-primary-50 text-primary-700 text-xs font-semibold px-2.5 py-1 rounded-md">
                    {category?.name || "Unknown Category"}
                  </span>
                </div>
                {subCategory.recoveryTime && (
                  <div className="mb-3 text-sm bg-orange-50 text-orange-800 px-3 py-1.5 rounded-lg border border-orange-100 inline-block w-fit">
                    <span className="font-semibold">Recovery:</span> {subCategory.recoveryTime}
                  </div>
                )}
                <p className="text-sm text-gray-500 mb-6 flex-1 mt-1">
                  {subCategory.description || "No description provided."}
                </p>
                <div className="flex justify-end pt-4 border-t border-gray-100 mt-auto">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEdit(subCategory);
                    }}
                    className="text-primary-600 hover:text-primary-800 flex items-center gap-1.5 text-sm font-semibold transition-colors bg-primary-50 hover:bg-primary-100 px-3 py-1.5 rounded-lg"
                  >
                    <Edit2 size={16} /> Edit
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {isAddModalOpen && (
        <AddTreatmentSubCategoryModal
          onClose={handleCloseModal}
          subCategoryToEdit={selectedSubCategory}
        />
      )}

      {/* View Details Modal */}
      {viewingSubCategory && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <h3 className="text-xl font-bold text-gray-900">Sub-Category Details</h3>
              <button onClick={() => setViewingSubCategory(null)} className="text-gray-400 hover:text-gray-600 bg-white hover:bg-gray-100 rounded-full p-2 transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</label>
                <p className="text-gray-900 font-medium mt-1 text-lg">{viewingSubCategory.name}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</label>
                  <p className="text-primary-700 mt-1 font-medium bg-primary-50 px-3 py-1.5 rounded-lg inline-block text-sm border border-primary-100">
                    {categories.find((c: any) => c.id === viewingSubCategory.categoryId)?.name || "Unknown"}
                  </p>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</label>
                  <div className="mt-1">
                    <span className={`px-3 py-1.5 text-xs uppercase tracking-wider font-bold rounded-lg border inline-block ${viewingSubCategory.status === "ACTIVE" ? "bg-green-50 border-green-200 text-green-700" : "bg-gray-50 border-gray-200 text-gray-600"}`}>
                      {viewingSubCategory.status}
                    </span>
                  </div>
                </div>
              </div>
              {viewingSubCategory.recoveryTime && (
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Recovery Time</label>
                  <p className="text-orange-800 mt-1 font-medium bg-orange-50 px-3 py-1.5 rounded-lg border border-orange-100">
                    {viewingSubCategory.recoveryTime}
                  </p>
                </div>
              )}
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Description</label>
                <p className="text-gray-700 mt-1 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100 whitespace-pre-wrap">
                  {viewingSubCategory.description || "No description provided."}
                </p>
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex justify-end gap-3 bg-gray-50/50">
              <button onClick={() => setViewingSubCategory(null)} className="px-5 py-2.5 text-gray-700 font-medium hover:bg-gray-200 bg-gray-100 rounded-xl transition-colors">
                Close
              </button>
              <button 
                onClick={() => {
                  setViewingSubCategory(null);
                  handleEdit(viewingSubCategory);
                }} 
                className="px-5 py-2.5 text-white font-medium bg-primary-600 hover:bg-primary-700 rounded-xl transition-colors flex items-center gap-2"
              >
                <Edit2 size={18} /> Edit Sub-Category
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
