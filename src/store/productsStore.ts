import { create } from 'zustand';

/**
 * Products Store - Manages products data, pagination, search, and filtering
 * Implements client-side caching to avoid repeat API calls
 */

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  category: string;
  thumbnail: string;
  images: string[];
  [key: string]: any;
}

export interface PaginationData {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

interface ProductsState {
  products: Product[];
  selectedProduct: Product | null;
  isLoading: boolean;
  error: string | null;
  pagination: {
    skip: number;
    limit: number;
    total: number;
  };
  categories: string[];
  // Cache to store fetched data and avoid repeat API calls
  cache: Map<string, { data: PaginationData; timestamp: number }>;

  // Actions
  fetchProducts: (skip?: number, limit?: number) => Promise<void>;
  fetchProductById: (id: number) => Promise<void>;
  searchProducts: (query: string, skip?: number, limit?: number) => Promise<void>;
  fetchProductsByCategory: (category: string, skip?: number, limit?: number) => Promise<void>;
  fetchCategories: () => Promise<void>;
  setPagination: (skip: number, limit: number) => void;
}

export const useProductsStore = create<ProductsState>((set, get) => ({
  products: [],
  selectedProduct: null,
  isLoading: false,
  error: null,
  pagination: {
    skip: 0,
    limit: 10,
    total: 0,
  },
  categories: [],
  cache: new Map(),

  /**
   * Fetch products with pagination
   * Implements caching: stores results for 5 minutes
   * Why caching: Reduces API calls, improves UX responsiveness
   */
  fetchProducts: async (skip = 0, limit = 10) => {
    const cacheKey = `products-${skip}-${limit}`;
    const cached = get().cache.get(cacheKey);
    const now = Date.now();

    // Return cached data if it's less than 5 minutes old
    if (cached && now - cached.timestamp < 5 * 60 * 1000) {
      set({
        products: cached.data.products,
        pagination: {
          skip: cached.data.skip,
          limit: cached.data.limit,
          total: cached.data.total,
        },
      });
      return;
    }

    set({ isLoading: true, error: null });
    try {
      const response = await fetch(
        `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
      );

      if (!response.ok) throw new Error('Failed to fetch products');

      const data = await response.json();

      // Cache the result
      const cacheData: PaginationData = {
        products: data.products,
        total: data.total,
        skip: data.skip,
        limit: data.limit,
      };

      const cache = get().cache;
      cache.set(cacheKey, { data: cacheData, timestamp: now });

      set({
        products: data.products,
        pagination: {
          skip: data.skip,
          limit: data.limit,
          total: data.total,
        },
        isLoading: false,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch products';
      set({ error: errorMessage, isLoading: false });
    }
  },

  /**
   * Fetch single product by ID
   */
  fetchProductById: async (id: number) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`https://dummyjson.com/products/${id}`);

      if (!response.ok) throw new Error('Failed to fetch product');

      const product = await response.json();
      set({ selectedProduct: product, isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch product';
      set({ error: errorMessage, isLoading: false });
    }
  },

  /**
   * Search products by query
   */
  searchProducts: async (query: string, skip = 0, limit = 10) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(
        `https://dummyjson.com/products/search?q=${query}&limit=${limit}&skip=${skip}`
      );

      if (!response.ok) throw new Error('Failed to search products');

      const data = await response.json();
      set({
        products: data.products,
        pagination: {
          skip: data.skip,
          limit: data.limit,
          total: data.total,
        },
        isLoading: false,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to search products';
      set({ error: errorMessage, isLoading: false });
    }
  },

  /**
   * Fetch products by category with pagination
   */
  fetchProductsByCategory: async (category: string, skip = 0, limit = 10) => {
    const cacheKey = `products-category-${category}-${skip}-${limit}`;
    const cached = get().cache.get(cacheKey);
    const now = Date.now();

    if (cached && now - cached.timestamp < 5 * 60 * 1000) {
      set({
        products: cached.data.products,
        pagination: {
          skip: cached.data.skip,
          limit: cached.data.limit,
          total: cached.data.total,
        },
      });
      return;
    }

    set({ isLoading: true, error: null });
    try {
      const response = await fetch(
        `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`
      );

      if (!response.ok) throw new Error('Failed to fetch products by category');

      const data = await response.json();

      const cacheData: PaginationData = {
        products: data.products,
        total: data.total,
        skip: data.skip,
        limit: data.limit,
      };

      const cache = get().cache;
      cache.set(cacheKey, { data: cacheData, timestamp: now });

      set({
        products: data.products,
        pagination: {
          skip: data.skip,
          limit: data.limit,
          total: data.total,
        },
        isLoading: false,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch products by category';
      set({ error: errorMessage, isLoading: false });
    }
  },

  /**
   * Fetch all available categories
   */
  fetchCategories: async () => {
    try {
      const response = await fetch('https://dummyjson.com/products/categories');

      if (!response.ok) throw new Error('Failed to fetch categories');

      const categories = await response.json();
      set({ categories });
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  },

  /**
   * Update pagination state
   */
  setPagination: (skip: number, limit: number) => {
    set((state) => ({
      pagination: { ...state.pagination, skip, limit },
    }));
  },
}));
