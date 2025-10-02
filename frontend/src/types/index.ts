export interface Post {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content?: string;
  cover_image: string | null;
  author: string;
  published_at: string;
  category_name: string | null;
  category_slug: string | null;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  count: number;
}

export interface Tag {
  id: number;
  name: string;
  slug: string;
  count: number;
}

export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  role: 'admin' | 'editor' | 'user';
  created_at?: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: User;
  token?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  post?: Post;
  posts?: Post[];
  categories?: Category[];
  tags?: Tag[];
  total?: number;
  page?: number;
  pageSize?: number;
  totalPages?: number;
  message?: string;
}