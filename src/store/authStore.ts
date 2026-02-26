import { create } from 'zustand';

/**
 * Auth Store - Manages user authentication state
 * Why Zustand over Redux?
 * 1. Simpler API - No action creators or reducers boilerplate
 * 2. Smaller bundle size - Perfect for apps that don't need Redux complexity
 * 3. Easier async operations - Direct support for async actions
 * 4. Less boilerplate - Direct state manipulation
 * 5. Built-in localStorage integration capability
 */

interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
}

interface AuthState {
  token: string | null;
  user: User | null;
  isLoading: boolean;
  error: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  setToken: (token: string) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: typeof window !== 'undefined' ? localStorage.getItem('token') : null,
  user: typeof window !== 'undefined' ? 
    (() => {
      const saved = localStorage.getItem('user');
      return saved ? JSON.parse(saved) : null;
    })() : null,
  isLoading: false,
  error: null,

  /**
   * Login action - Calls DummyJSON auth API
   * Stores token and user info in state and localStorage
   */
  login: async (username: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch('https://dummyjson.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        throw new Error('Login failed');
      }

      const data = await response.json();
      const token = data.token;
      const user = {
        id: data.id,
        username: data.username,
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
      };

      // Store in localStorage for persistence
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      set({ token, user, isLoading: false });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed';
      set({ error: errorMessage, isLoading: false });
      throw error;
    }
  },

  /**
   * Logout action - Clears auth state and localStorage
   */
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    set({ token: null, user: null });
  },

  /**
   * Set token action - Used for restoring session from localStorage
   */
  setToken: (token: string) => {
    set({ token });
  },
}));
