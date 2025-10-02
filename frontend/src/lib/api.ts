import axios from 'axios';
import { Post, Category, Tag, ApiResponse } from '@/types';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Add authorization header for protected routes
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

//use axios to handle http request and response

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

export const authApi = {
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  register: async (email: string, password: string, firstName: string, lastName: string) => {
    const response = await api.post('/auth/register', { 
      email, 
      password, 
      firstName, 
      lastName 
    });
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  logout: async () => {
    const response = await api.post('/auth/logout');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    return response.data;
  }
};

export default api;