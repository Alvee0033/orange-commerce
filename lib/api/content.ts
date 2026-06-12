import { apiRequest } from './client';
import { BlogPost } from './types';

export function getBlogPosts() {
  return apiRequest<BlogPost[]>('/api/v1/content/blog');
}

export function getBlogPostById(id: string) {
  return apiRequest<BlogPost>(`/api/v1/content/blog/${id}`);
}
