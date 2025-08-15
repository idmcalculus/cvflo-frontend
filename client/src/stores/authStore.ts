import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../types';
import { apiClient } from '../lib/api';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: {
    email: string;
    password: string;
    first_name: string;
    last_name: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        try {
          const response = await apiClient.login({ email, password });
          
          // Check if email is verified
          if (!response.user.is_email_verified) {
            set({ isLoading: false });
            // Create a custom error with email for verification page
            const emailVerificationError = new Error('Email not verified');
            (emailVerificationError as any).code = 'EMAIL_NOT_VERIFIED';
            (emailVerificationError as any).email = response.user.email;
            throw emailVerificationError;
          }
          
          set({
            user: response.user,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      register: async (data) => {
        set({ isLoading: true });
        try {
          const response = await apiClient.register(data);
          
          // Check if email verification is required
          if (response.user && !response.user.is_email_verified) {
            set({ isLoading: false });
            // Create a custom error with email for verification page
            const emailVerificationError = new Error('Email verification required');
            (emailVerificationError as any).code = 'EMAIL_VERIFICATION_REQUIRED';
            (emailVerificationError as any).email = response.user.email;
            throw emailVerificationError;
          }
          
          set({
            user: response.user,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      logout: async () => {
        try {
          await apiClient.logout();
        } finally {
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      },

      refreshProfile: async () => {
        if (!get().isAuthenticated) return;
        
        try {
          const user = await apiClient.getProfile();
          set({ user });
        } catch (error) {
          // If profile fetch fails, user might be logged out
          set({
            user: null,
            isAuthenticated: false,
          });
          throw error;
        }
      },

      setLoading: (loading: boolean) => set({ isLoading: loading }),
    }),
    {
      name: 'cvflo-auth',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        // When the store is rehydrated from localStorage, make sure the API client has the token
        if (state?.isAuthenticated && state?.user) {
          // The token should be available in localStorage if the user is authenticated
          const token = localStorage.getItem('auth_token');
          if (token) {
            apiClient.setToken(token);
          }
        }
      },
    }
  )
);