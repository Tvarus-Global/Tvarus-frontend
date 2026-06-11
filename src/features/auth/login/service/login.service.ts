import apiClient from "@/lib/api-client";
import type { User, UserRole } from "@/types";

export interface LoginPayload {
  email: string;
  password?: string;
}

export interface LoginResult {
  success: boolean;
  message?: string;
  user?: User;
}

// Demo credentials for testing
const DEMO_USERS: Record<
  string,
  { email: string; password: string; name: string; role: UserRole }
> = {
  doctor: {
    email: "doctor@tvarus.com",
    password: "doctor123",
    name: "Dr. Smith",
    role: "doctor",
  },
  hospital: {
    email: "hospital@tvarus.com",
    password: "hospital123",
    name: "Hospital Admin",
    role: "hospital",
  },
  patient: {
    email: "patient@tvarus.com",
    password: "patient123",
    name: "John Doe",
    role: "patient",
  },
};

export const login = async (payload: LoginPayload): Promise<LoginResult> => {
  try {
    const response = await apiClient.post(
      "/auth/portal/login",
      {
        username: payload.email,
        password: payload.password,
      },
      {
        headers: {
          accept: "*/*",
        },
      }
    );

    if (response.data && response.data.success) {
      const token =
        response.headers["authorization"] ||
        response.headers["Authorization"] ||
        response.data.data.token;
        
      const userData = response.data.data.user || response.data.data;

      const roles = userData.roles || [];
      let mappedRole: UserRole = "patient";
      if (roles.includes("DOCTOR")) {
        mappedRole = "doctor";
      } else if (roles.includes("HOSPITAL")) {
        mappedRole = "hospital";
      } else if (roles.includes("PATIENT")) {
        mappedRole = "patient";
      } else if (roles.includes("SUPER_ADMIN") || roles.includes("ADMIN")) {
        mappedRole = "patient"; 
      }

      const user: User = {
        id: userData.id,
        email: userData.email,
        name: userData.name || "User",
        role: mappedRole,
        token: token,
        roles: roles,
        permissions: userData.permissions || [],
      };

      return { success: true, user };
    } else {
      return {
        success: false,
        message: response.data?.message || "Invalid credentials",
      };
    }
  } catch (error: any) {
    const matchedDemoRole = Object.keys(DEMO_USERS).find(
      (roleKey) =>
        DEMO_USERS[roleKey].email === payload.email &&
        DEMO_USERS[roleKey].password === payload.password
    );

    if (matchedDemoRole) {
      const demoUser = DEMO_USERS[matchedDemoRole];
      const user: User = {
        id: `${demoUser.role}-001`,
        email: demoUser.email,
        role: demoUser.role,
        name: demoUser.name,
        token: `mock-token-${Math.random().toString(36).substring(2, 9)}`,
        roles: demoUser.role ? [demoUser.role.toUpperCase()] : [],
      };
      return { success: true, user };
    }

    const errorMessage =
      error.response?.data?.message ||
      error.message ||
      "Failed to connect to authentication server";
    return { success: false, message: errorMessage };
  }
};
