"use client";

import React, { useState, useEffect } from "react";
import { X, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { adminService, InviteTeamMemberPayload } from "../service/admin.service";

interface InviteMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  hospitalId: string | null;
  hospitalName?: string;
  onSuccess: () => void;
}

export default function InviteMemberModal({
  isOpen,
  onClose,
  hospitalId,
  hospitalName,
  onSuccess,
}: InviteMemberModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    permissions: "HOSPITAL_DASHBOARD",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setFormData({
        name: "",
        email: "",
        phone: "",
        permissions: "HOSPITAL_DASHBOARD",
      });
      setError(null);
    }
  }, [isOpen]);

  if (!isOpen || !hospitalId) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const payload: InviteTeamMemberPayload = {
      invitations: [
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          permissions: [formData.permissions],
        },
      ],
    };

    try {
      await adminService.inviteTeamMember(hospitalId, payload);
      toast.success(
        <span>
          <span className="font-bold">{formData.name}</span> has been invited successfully! Credentials have been sent to <span className="font-bold">{formData.email}</span>
        </span>
      );
      onSuccess();
      onClose();
    } catch (err: any) {
      console.error("Failed to invite member:", err);
      setError(
        err.response?.data?.message || "An error occurred while inviting the member."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-hidden flex flex-col animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <div className="flex items-center gap-3">
            <div className="bg-sky-100 p-2 rounded-lg text-sky-600">
              <UserPlus size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Invite Member</h3>
              {hospitalName && (
                <p className="text-sm text-gray-500 mt-0.5">To {hospitalName}</p>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        <div className="p-6 overflow-y-auto">
          {error && (
            <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-lg text-sm border border-red-100">
              {error}
            </div>
          )}
          <form id="invite-member-form" onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                required
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500 outline-none"
                placeholder="e.g. John Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500 outline-none"
                placeholder="email@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number
              </label>
              <input
                required
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500 outline-none"
                placeholder="9876543210"
              />
            </div>
            {/* <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Permissions
              </label>
              <select
                required
                name="permissions"
                value={formData.permissions}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-500 outline-none bg-white"
              >
                <option value="HOSPITAL_DASHBOARD">Hospital Dashboard</option>
                <option value="HOSPITAL_ADMIN">Hospital Admin</option>
              </select>
            </div> */}
          </form>
        </div>
        <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            Cancel
          </button>
          <button
            form="invite-member-form"
            type="submit"
            disabled={isSubmitting}
            className="bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white font-bold py-2 px-6 rounded-lg transition-colors flex items-center gap-2 shadow-md"
          >
            {isSubmitting ? "Inviting..." : "Send Invite"}
          </button>
        </div>
      </div>
    </div>
  );
}
