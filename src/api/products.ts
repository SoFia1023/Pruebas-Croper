import api from './axios';
import type { Product, ProductFormData } from '../types';

export const getProducts = async (): Promise<Product[]> => {
  const { data } = await api.get('/products');
  return data;
};

export const getProduct = async (id: string): Promise<Product> => {
  const { data } = await api.get(`/products/${id}`);
  return data;
};

export const createProduct = async (product: ProductFormData): Promise<Product> => {
  const { data } = await api.post('/products', product);
  return data;
};

export const updateProduct = async (id: string, product: ProductFormData): Promise<Product> => {
  const { data } = await api.patch(`/products/${id}`, product);
  return data;
};

export const deleteProduct = async (id: string): Promise<void> => {
  await api.delete(`/products/${id}`);
};