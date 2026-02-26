import { create } from 'zustand';

/**
 * Users Store - Manages users data, pagination, and search
 * Implements client-side caching to avoid repeat API calls
 */

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  gender: string;
  company: {
    name: string;
    [key: string]: any;
  };
  [key: string]: any;
}

export interface PaginationData {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}

interface UsersState {
  users: User[];
  selectedUser: User | null;
  isLoading: boolean;
  error: string | null;
  pagination: {
    skip: number;
    limit: number;
    total: number;
  };
  // Cache to store fetched data and avoid repeat API calls
  cache: Map<string, { data: PaginationData; timestamp: number }>;

  // Actions
  fetchUsers: (skip?: number, limit?: number) => Promise<void>;
  fetchUserById: (id: number) => Promise<void>;
  searchUsers: (query: string, skip?: number, limit?: number) => Promise<void>;
  setPagination: (skip: number, limit: number) => void;
}

export const useUsersStore = create<UsersState>((set, get) => ({
  users: [],
  selectedUser: null,
  isLoading: false,
  error: null,
  pagination: {
    skip: 0,
    limit: 10,
    total: 0,
  },
  cache: new Map(),

  /**
   * Fetch users with pagination
   * Implements caching: stores results for 5 minutes
   * Why caching: Reduces API calls, improves UX responsiveness
   */
  fetchUsers: async (skip = 0, limit = 10) => {
    const cacheKey = `users-${skip}-${limit}`;
    const cached = get().cache.get(cacheKey);
    const now = Date.now();

    // Return cached data if it's less than 5 minutes old
    if (cached && now - cached.timestamp < 5 * 60 * 1000) {
      set({
        users: cached.data.users,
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
        `https://dummyjson.com/users?limit=${limit}&skip=${skip}`
      );

      if (!response.ok) throw new Error('Failed to fetch users');

      const data = await response.json();

      // Cache the result
      const cacheData: PaginationData = {
        users: data.users,
        total: data.total,
        skip: data.skip,
        limit: data.limit,
      };

      const cache = get().cache;
      cache.set(cacheKey, { data: cacheData, timestamp: now });

      set({
        users: data.users,
        pagination: {
          skip: data.skip,
          limit: data.limit,
          total: data.total,
        },
        isLoading: false,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch users';
      set({ error: errorMessage, isLoading: false });
    }
  },

  /**
   * Fetch single user by ID
   */
  fetchUserById: async (id: number) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`https://dummyjson.com/users/${id}`);

      if (!response.ok) throw new Error('Failed to fetch user');

      const user = await response.json();
      set({ selectedUser: user, isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch user';
      set({ error: errorMessage, isLoading: false });
    }
  },

  /**
   * Search users by query
   */
  searchUsers: async (query: string, skip = 0, limit = 10) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(
        `https://dummyjson.com/users/search?q=${query}&limit=${limit}&skip=${skip}`
      );

      if (!response.ok) throw new Error('Failed to search users');

      const data = await response.json();
      set({
        users: data.users,
        pagination: {
          skip: data.skip,
          limit: data.limit,
          total: data.total,
        },
        isLoading: false,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to search users';
      set({ error: errorMessage, isLoading: false });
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
