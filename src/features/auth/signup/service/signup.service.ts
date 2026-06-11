import apiClient from "@/lib/api-client";
import type { User, UserRole } from "@/types";

export interface SignupPayload {
  name: string;
  email: string;
  password?: string;
  role: string;
}

export interface SignupResult {
  success: boolean;
  message?: string;
  user?: User;
}

export const signup = async (payload: SignupPayload): Promise<SignupResult> => {
  // Mock successful signup since there is no real endpoint implemented yet
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockUser: User = {
        id: `usr-${Math.random().toString(36).substring(2, 9)}`,
        email: payload.email,
        name: payload.name,
        role: payload.role as UserRole,
        token: `mock-token-${Math.random().toString(36).substring(2, 9)}`,
        roles: [payload.role.toUpperCase()],
      };
      
      resolve({
        success: true,
        user: mockUser,
      });
    }, 800);
  });
};
