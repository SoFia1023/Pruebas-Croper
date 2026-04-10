import { create } from 'zustand';
import type { Product, ProductFormData } from '../types';
import * as productsApi from '../api/products';

interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
  currentPage: number;
  itemsPerPage: number;
  fetchProducts: () => Promise<void>;
  createProduct: (data: ProductFormData) => Promise<void>;
  updateProduct: (id: string, data: ProductFormData) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  setPage: (page: number) => void;
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  loading: false,
  error: null,
  currentPage: 1,
  itemsPerPage: 5,

  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
      const products = await productsApi.getProducts();
      set({ products, loading: false });
    } catch {
      set({ error: 'Error al cargar productos', loading: false });
    }
  },

  createProduct: async (data) => {
    await productsApi.createProduct(data);
    await get().fetchProducts();
  },

  updateProduct: async (id, data) => {
    await productsApi.updateProduct(id, data);
    await get().fetchProducts();
  },

  deleteProduct: async (id) => {
    await productsApi.deleteProduct(id);
    await get().fetchProducts();
  },

  setPage: (page) => set({ currentPage: page }),
}));