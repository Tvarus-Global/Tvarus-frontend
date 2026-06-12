import React, { useState, useEffect } from "react";
import { X, Loader2 } from "lucide-react";
import {
  useCreateTreatmentCategory,
  useUpdateTreatmentCategory,
} from "../hooks/useTreatmentCategories";

interface Props {
  onClose: () => void;
  categoryToEdit?: any;
}

export default function AddTreatmentCategoryModal({ onClose, categoryToEdit }: Props) {
  const isEditing = !!categoryToEdit;
  
  const createMutation = useCreateTreatmentCategory();
  const updateMutation = useUpdateTreatmentCategory();
  
  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<{name?: string; description?: string}>({});

  useEffect(() => {
    if (categoryToEdit) {
      setName(categoryToEdit.name || "");
      setDescription(categoryToEdit.description || "");
    }
  }, [categoryToEdit]);

  const validate = () => {
    const newErrors: {name?: string; description?: string} = {};
    if (!name || name.length < 2) newErrors.name = "Name is required (min 2 chars)";
    if (!description || description.length < 5) newErrors.description = "Description is required (min 5 chars)";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const data = { name, description };

    if (isEditing) {
      updateMutation.mutate(
        { id: categoryToEdit.id, payload: data },
        {
          onSuccess: () => {
            onClose();
          },
        }
      );
    } else {
      createMutation.mutate(data, {
        onSuccess: () => {
          onClose();
        },
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md flex flex-col max-h-[90vh]">
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100 flex-shrink-0">
          <h2 className="text-xl font-semibold text-gray-900">
            {isEditing ? "Edit Category" : "Add Treatment Category"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="overflow-y-auto p-6 flex-1">
          <form id="category-form" onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category Name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                placeholder="e.g., Cardiology"
                className={`w-full px-4 py-2 rounded-lg border ${
                  errors.name ? "border-red-300 focus:ring-red-500" : "border-gray-300 focus:ring-primary-500"
                } focus:outline-none focus:ring-2`}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-500">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter a brief description..."
                rows={3}
                className={`w-full px-4 py-2 rounded-lg border ${
                  errors.description ? "border-red-300 focus:ring-red-500" : "border-gray-300 focus:ring-primary-500"
                } focus:outline-none focus:ring-2`}
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-500">{errors.description}</p>
              )}
            </div>
          </form>
        </div>

        <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3 flex-shrink-0 bg-gray-50 rounded-b-2xl">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="category-form"
            disabled={isSubmitting}
            className="px-6 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors flex items-center justify-center min-w-[120px]"
          >
            {isSubmitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : isEditing ? (
              "Save Changes"
            ) : (
              "Add Category"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
