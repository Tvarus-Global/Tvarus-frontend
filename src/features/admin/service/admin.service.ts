import apiClient from "@/lib/api-client";
import { ApiResponse } from "@/types";

export interface CreateHospitalPayload {
  name: string;
  email: string;
  phoneNumber: string;
  website: string;
  certificateName: string;
  termsAndConditions: string;
  privacyPolicy: string;
}

export interface InviteTeamMemberPayload {
  invitations: {
    name: string;
    email: string;
    phone: string;
    permissions: string[];
  }[];
}

class AdminService {
  async getHospitals() {
    const response = await apiClient.get<ApiResponse<any>>("/hospitals");
    return response.data;
  }

  async addHospital(payload: CreateHospitalPayload) {
    const response = await apiClient.post<ApiResponse<any>>("/hospitals", payload);
    return response.data;
  }

  async updateHospital(hospitalId: string, payload: any) {
    const response = await apiClient.put<ApiResponse<any>>(`/hospitals/${hospitalId}`, payload);
    return response.data;
  }

  async inviteTeamMember(hospitalId: string, payload: InviteTeamMemberPayload) {
    const response = await apiClient.post<ApiResponse<any>>(
      `/hospitals/${hospitalId}/team-members/invite`,
      payload
    );
    return response.data;
  }

  async getTeamMembers(hospitalId: string) {
    const response = await apiClient.get<ApiResponse<any>>(
      `/hospitals/${hospitalId}/team-members`
    );
    return response.data;
  }
}

export const adminService = new AdminService();
