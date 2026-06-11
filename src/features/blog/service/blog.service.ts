import apiClient from "@/lib/api-client";
import type { BlogPost, ApiResponse } from "@/types";

export const getBlogPosts = async (params?: Record<string, string>): Promise<ApiResponse<BlogPost[]>> => {
  const { data } = await apiClient.get<ApiResponse<BlogPost[]>>("/blog", { params });
  return data;
};

export const getBlogPostById = async (id: string): Promise<ApiResponse<BlogPost>> => {
  const { data } = await apiClient.get<ApiResponse<BlogPost>>(`/blog/${id}`);
  return data;
};
