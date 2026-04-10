export interface Product {
  _id: string;
  name: string;
  description?: string;
  price: number;
  stock: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductFormData {
  name: string;
  description?: string;
  price: number;
  stock: number;
}

export interface AuthResponse {
  access_token: string;
}

export interface LoginData {
  email: string;
  password: string;
}