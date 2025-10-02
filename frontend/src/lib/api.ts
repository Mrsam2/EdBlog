import axios from 'axios';
import { Post, Category, Tag, ApiResponse } from '@/types';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const postsApi = {
  getAll: async (page = 1, pageSize = 6, search = '') => {
    const response = await api.get<ApiResponse<Post>>('/posts', {
      params: { page, pageSize, search }
    });
    return response.data;
  },

  getBySlug: async (slug: string) => {
    const response = await api.get<ApiResponse<Post>>(`/posts/${slug}`);
    return response.data;
  },

  getByCategory: async (categorySlug: string) => {
    const response = await api.get<ApiResponse<Post>>(`/posts/category/${categorySlug}`);
    return response.data;
  },

  getByTag: async (tagSlug: string) => {
    const response = await api.get<ApiResponse<Post>>(`/posts/tag/${tagSlug}`);
    return response.data;
  }
};

export const categoriesApi = {
  getAll: async () => {
    const response = await api.get<ApiResponse<Category>>('/categories');
    return response.data;
  }
};

export const tagsApi = {
  getAll: async () => {
    const response = await api.get<ApiResponse<Tag>>('/tags');
    return response.data;
  }
};

export default api;