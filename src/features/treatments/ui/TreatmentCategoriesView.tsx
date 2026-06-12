"use client";

import React, { useState } from "react";
import { Plus, Loader2, Edit2, X } from "lucide-react";
import { useTreatmentCategories } from "../hooks/useTreatmentCategories";
import AddTreatmentCategoryModal from "./AddTreatmentCategoryModal";

export default function TreatmentCategoriesView() {
  const { data, isLoading, error } = useTreatmentCategories();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<any>(null); // Passed for editing
  const [viewingCategory, setViewingCategory] = useState<any>(null); // Passed for viewing

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12 text-red-500">
        Failed to load treatment categories. Please try again.
      </div>
    );
  }

  const categories = data?.data || [];

  const handleEdit = (category: any) => {
    setSelectedCategory(category);
    setIsAddModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsAddModalOpen(false);
    setSelectedCategory(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-900">Categories</h2>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-1 md:gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm md:text-base whitespace-nowrap"
        >
          <Plus size={16} className="md:w-[18px] md:h-[18px]" />
          <span>Add Category</span>
        </button>
      </div>

      {categories.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-gray-500">No treatment categories found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category: any) => (
            <div 
              key={category.id} 
              className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-lg hover:border-primary-200 transition-all duration-300 flex flex-col h-full group cursor-pointer"
              onClick={() => setViewingCategory(category)}
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors">{category.name}</h3>
                <span
                  className={`px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold rounded-full ${
                    category.status === "ACTIVE"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {category.status}
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-6 flex-1">
                {category.description || "No description provided."}
              </p>
              <div className="flex justify-end pt-4 border-t border-gray-100">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleEdit(category);
                  }}
                  className="text-primary-600 hover:text-primary-800 flex items-center gap-1.5 text-sm font-semibold transition-colors bg-primary-50 hover:bg-primary-100 px-3 py-1.5 rounded-lg"
                >
                  <Edit2 size={16} /> Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {isAddModalOpen && (
        <AddTreatmentCategoryModal
          onClose={handleCloseModal}
          categoryToEdit={selectedCategory}
        />
      )}

      {/* View Details Modal */}
      {viewingCategory && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <h3 className="text-xl font-bold text-gray-900">Category Details</h3>
              <button onClick={() => setViewingCategory(null)} className="text-gray-400 hover:text-gray-600 bg-white hover:bg-gray-100 rounded-full p-2 transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</label>
                <p className="text-gray-900 font-medium mt-1 text-lg">{viewingCategory.name}</p>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</label>
                <div className="mt-1">
                  <span className={`px-3 py-1 text-xs uppercase tracking-wider font-bold rounded-full ${viewingCategory.status === "ACTIVE" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                    {viewingCategory.status}
                  </span>
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Description</label>
                <p className="text-gray-700 mt-1 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100 whitespace-pre-wrap">
                  {viewingCategory.description || "No description provided."}
                </p>
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex justify-end gap-3 bg-gray-50/50">
              <button onClick={() => setViewingCategory(null)} className="px-5 py-2.5 text-gray-700 font-medium hover:bg-gray-200 bg-gray-100 rounded-xl transition-colors">
                Close
              </button>
              <button 
                onClick={() => {
                  setViewingCategory(null);
                  handleEdit(viewingCategory);
                }} 
                className="px-5 py-2.5 text-white font-medium bg-primary-600 hover:bg-primary-700 rounded-xl transition-colors flex items-center gap-2"
              >
                <Edit2 size={18} /> Edit Category
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
