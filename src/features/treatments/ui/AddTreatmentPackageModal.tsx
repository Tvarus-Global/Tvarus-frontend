import React, { useState, useEffect } from "react";
import { X, Loader2, Plus, Trash2, ChevronDown } from "lucide-react";
import {
  useCreateTreatmentPackage,
  useUpdateTreatmentPackage,
} from "../hooks/useTreatmentPackages";
import { useTreatmentCategories } from "../hooks/useTreatmentCategories";
import { useTreatmentSubCategories } from "../hooks/useTreatmentSubCategories";

interface Props {
  onClose: () => void;
  packageToEdit?: any;
  hospitalId: string;
}

export default function AddTreatmentPackageModal({ onClose, packageToEdit, hospitalId }: Props) {
  const isEditing = !!packageToEdit;
  
  const [categoryId, setCategoryId] = useState("");

  const { data: categoriesData } = useTreatmentCategories();
  const categories = categoriesData?.data || [];

  const { data: subCategoriesData } = useTreatmentSubCategories(categoryId || undefined, {
    enabled: !!categoryId || isEditing,
  });
  const subCategories = subCategoriesData?.data || [];

  const createMutation = useCreateTreatmentPackage();
  const updateMutation = useUpdateTreatmentPackage();
  
  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  const [subCategoryId, setSubCategoryId] = useState("");
  const [name, setName] = useState("");
  const [stayDuration, setStayDuration] = useState("");
  const [price, setPrice] = useState<number | "">("");
  
  const [leadSurgeonName, setLeadSurgeonName] = useState("");
  const [leadSurgeonSpecialty, setLeadSurgeonSpecialty] = useState("");
  const [leadSurgeonExperience, setLeadSurgeonExperience] = useState("");
  const [leadSurgeonPhoto, setLeadSurgeonPhoto] = useState("");

  const [inclusions, setInclusions] = useState<string[]>([""]);
  
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (packageToEdit) {
      setSubCategoryId(packageToEdit.subCategoryId || "");
      setName(packageToEdit.name || "");
      setStayDuration(packageToEdit.stayDuration || "");
      setPrice(packageToEdit.price || "");
      setLeadSurgeonName(packageToEdit.leadSurgeonName || "");
      setLeadSurgeonSpecialty(packageToEdit.leadSurgeonSpecialty || "");
      setLeadSurgeonExperience(packageToEdit.leadSurgeonExperience || "");
      setLeadSurgeonPhoto(packageToEdit.leadSurgeonPhoto || "");
      setInclusions(packageToEdit.inclusions?.length ? packageToEdit.inclusions : [""]);

      // Try to find and set the categoryId for the editing subcategory
      if (packageToEdit.subCategoryId && subCategories.length > 0 && !categoryId) {
        const sub = subCategories.find((s: any) => s.id === packageToEdit.subCategoryId);
        if (sub && sub.categoryId) {
          setCategoryId(sub.categoryId);
        }
      }
    }
  }, [packageToEdit, subCategories, categoryId]);

  const handleInclusionChange = (index: number, value: string) => {
    const newInclusions = [...inclusions];
    newInclusions[index] = value;
    setInclusions(newInclusions);
  };

  const addInclusion = () => setInclusions([...inclusions, ""]);
  
  const removeInclusion = (index: number) => {
    if (inclusions.length === 1) return;
    const newInclusions = inclusions.filter((_, i) => i !== index);
    setInclusions(newInclusions);
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!subCategoryId) newErrors.subCategoryId = "Please select a sub-category";
    if (!name || name.length < 2) newErrors.name = "Name is required";
    if (!stayDuration) newErrors.stayDuration = "Stay duration is required";
    if (price !== "" && price <= 0) newErrors.price = "Valid cost must be greater than 0";
    
    // Filter out empty inclusions before saving
    const validInclusions = inclusions.filter(inc => inc.trim() !== "");
    if (validInclusions.length === 0) newErrors.inclusions = "At least one inclusion is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const validInclusions = inclusions.filter(inc => inc.trim() !== "");

    const data = { 
      subCategoryId, 
      hospitalId, 
      name, 
      stayDuration, 
      price: price === "" ? 0 : Number(price),
      leadSurgeonName,
      leadSurgeonSpecialty,
      leadSurgeonExperience,
      leadSurgeonPhoto,
      inclusions: validInclusions
    };

    if (isEditing) {
      updateMutation.mutate(
        { id: packageToEdit.id, payload: data },
        { onSuccess: () => onClose() }
      );
    } else {
      createMutation.mutate(data, { onSuccess: () => onClose() });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl flex flex-col max-h-[90vh]">
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100 flex-shrink-0">
          <h2 className="text-xl font-semibold text-gray-900">
            {isEditing ? "Edit Treatment Package" : "Create Treatment Package"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="overflow-y-auto p-6 flex-1">
          <form id="package-form" onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* General Info */}
            <div className="space-y-4 md:col-span-2">
              <h3 className="text-lg font-medium text-gray-900 border-b pb-2">General Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Treatment Category</label>
                  <div className="relative">
                    <select
                      value={categoryId}
                      onChange={(e) => {
                        setCategoryId(e.target.value);
                        setSubCategoryId(""); // Reset sub-category when category changes
                      }}
                      className="w-full pl-4 pr-10 py-2 rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="">All Categories</option>
                      {categories.map((cat: any) => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                    <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Procedure / Sub-Category <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <select
                      value={subCategoryId}
                      onChange={(e) => setSubCategoryId(e.target.value)}
                      className={`w-full pl-4 pr-10 py-2 rounded-lg border appearance-none ${errors.subCategoryId ? "border-red-300" : "border-gray-300"} focus:outline-none focus:ring-2 focus:ring-primary-500`}
                    >
                      <option value="">Select a procedure...</option>
                      {subCategories.map((sub: any) => (
                        <option key={sub.id} value={sub.id}>{sub.name}</option>
                      ))}
                    </select>
                    <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                  {errors.subCategoryId && <p className="mt-1 text-xs text-red-500">{errors.subCategoryId}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Package Name <span className="text-red-500">*</span></label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    type="text"
                    placeholder="e.g., Premium Knee Arthroplasty"
                    className={`w-full px-4 py-2 rounded-lg border ${errors.name ? "border-red-300" : "border-gray-300"} focus:outline-none focus:ring-2 focus:ring-primary-500`}
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Stay Duration <span className="text-red-500">*</span></label>
                  <input
                    value={stayDuration}
                    onChange={(e) => setStayDuration(e.target.value)}
                    type="text"
                    placeholder="e.g., 3 Days, 2 Nights"
                    className={`w-full px-4 py-2 rounded-lg border ${errors.stayDuration ? "border-red-300" : "border-gray-300"} focus:outline-none focus:ring-2 focus:ring-primary-500`}
                  />
                  {errors.stayDuration && <p className="mt-1 text-xs text-red-500">{errors.stayDuration}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Cost</label>
                  <input
                    value={price}
                    onChange={(e) => setPrice(e.target.value === "" ? "" : Number(e.target.value))}
                    type="number"
                    min="0"
                    placeholder="e.g., 15000"
                    className={`w-full px-4 py-2 rounded-lg border ${errors.price ? "border-red-300" : "border-gray-300"} focus:outline-none focus:ring-2 focus:ring-primary-500`}
                  />
                  {errors.price && <p className="mt-1 text-xs text-red-500">{errors.price}</p>}
                </div>
              </div>
            </div>

            {/* Inclusions */}
            <div className="space-y-4 md:col-span-2">
              <h3 className="text-lg font-medium text-gray-900 border-b pb-2">Package Inclusions <span className="text-red-500">*</span></h3>
              {errors.inclusions && <p className="text-xs text-red-500">{errors.inclusions}</p>}
              
              {inclusions.map((inclusion, index) => (
                <div key={index} className="flex items-center gap-2">
                  <input
                    value={inclusion}
                    onChange={(e) => handleInclusionChange(index, e.target.value)}
                    type="text"
                    placeholder="e.g., Pre-operative screening"
                    className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <button
                    type="button"
                    onClick={() => removeInclusion(index)}
                    disabled={inclusions.length === 1}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg disabled:opacity-50"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={addInclusion}
                className="text-sm text-primary-600 font-medium hover:text-primary-800 flex items-center gap-1"
              >
                <Plus size={16} /> Add Inclusion
              </button>
            </div>

            {/* Surgeon Info */}
            <div className="space-y-4 md:col-span-2">
              <h3 className="text-lg font-medium text-gray-900 border-b pb-2">Lead Surgeon Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    value={leadSurgeonName}
                    onChange={(e) => setLeadSurgeonName(e.target.value)}
                    type="text"
                    placeholder="e.g., Dr. Jane Smith"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Specialty</label>
                  <input
                    value={leadSurgeonSpecialty}
                    onChange={(e) => setLeadSurgeonSpecialty(e.target.value)}
                    type="text"
                    placeholder="e.g., Orthopedic Surgeon"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Experience</label>
                  <input
                    value={leadSurgeonExperience}
                    onChange={(e) => setLeadSurgeonExperience(e.target.value)}
                    type="text"
                    placeholder="e.g., 15+ Years"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Photo URL</label>
                  <input
                    value={leadSurgeonPhoto}
                    onChange={(e) => setLeadSurgeonPhoto(e.target.value)}
                    type="text"
                    placeholder="https://..."
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>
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
            form="package-form"
            disabled={isSubmitting}
            className="px-6 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors flex items-center justify-center min-w-[140px]"
          >
            {isSubmitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : isEditing ? (
              "Save Changes"
            ) : (
              "Create Package"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
