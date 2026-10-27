console.log('authStore.ts loaded');

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@/types/auth';

interface AuthState {
  user: User | null;
  access: string | null;
  refresh: string | null;
  isAuthenticated: boolean;
  setUser: (user: User) => void;
  setToken: (access: string) => void;
  setRefreshToken: (refresh: string) => void;
  setIsAuthenticated: (isAuthenticated: boolean) => void;
  setAuth: (user: User, access: string, refresh?: string | null) => void;
  logout: () => void;
}

interface PasswordResetState {
  email: string;
  error: string | null;
  otp: string;
  setOtp: (otp: string) => void;
  setEmail: (email: string) => void;
  setError: (error: string | null) => void;
  resetState: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      access: null,
      refresh: null,
      isAuthenticated: false,

      setUser: (user) => set({ user }),
      setToken: (access) => set({ access }),
      setRefreshToken: (refresh) => set({ refresh }),
      setIsAuthenticated: (isAuthenticated) => set({ isAuthenticated }),

      setAuth: (user, access, refresh) => {
        console.log('setAuth called with', { user, access, refresh });
        set({
          user,
          access,
          refresh: refresh ?? null,
          isAuthenticated: true,
        });
      },

      logout: () =>
        set({
          user: null,
          access: null,
          refresh: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        access: state.access,
        refresh: state.refresh,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);

export const usePasswordResetStore = create<PasswordResetState>()(
  persist(
    (set) => ({
      email: '',
      error: null,
      otp: '',
      setEmail: (email) => set({ email }),
      setError: (error) => set({ error }),
      setOtp: (otp) => set({ otp }),
      resetState: () =>
        set({
          email: '',
          error: null,
          otp: '',
        }),
    }),
    {
      name: 'password-reset-storage',
    },
  ),
);
