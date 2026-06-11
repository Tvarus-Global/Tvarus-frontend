import { useQuery } from "@tanstack/react-query";
import { getBlogPosts, getBlogPostById } from "../service/blog.service";

export const useBlogPosts = (params?: Record<string, string>) => {
  return useQuery({
    queryKey: ["blog", params],
    queryFn: () => getBlogPosts(params),
  });
};

export const useBlogPostById = (id: string) => {
  return useQuery({
    queryKey: ["blog", id],
    queryFn: () => getBlogPostById(id),
    enabled: !!id,
  });
};
