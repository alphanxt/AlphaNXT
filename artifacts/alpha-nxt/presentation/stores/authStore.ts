/**
 * AuthStore — Presentation Layer (Zustand)
 *
 * Global authentication state. Driven by AuthRepository.onAuthStateChanged.
 * Components access this via the useAuthStore hook.
 */

import { create } from 'zustand';
import type { User } from '@/domain/entities/user';

interface AuthState {
  /** Authenticated user, or null when signed out */
  user: User | null;
  /** True while an auth operation (sign in / sign up) is in progress */
  isLoading: boolean;
  /** True when auth state has been resolved at least once (avoids flash of unauthenticated UI) */
  isInitialised: boolean;
  /** Last auth error message, or null */
  error: string | null;

  // Mutations
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setInitialised: (initialised: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
  reset: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: false,
  isInitialised: false,
  error: null,

  setUser: (user) =>
    set({ user, isLoading: false, error: null }),

  setLoading: (isLoading) => set({ isLoading }),

  setInitialised: (isInitialised) => set({ isInitialised }),

  setError: (error) => set({ error, isLoading: false }),

  clearError: () => set({ error: null }),

  reset: () =>
    set({
      user: null,
      isLoading: false,
      isInitialised: false,
      error: null,
    }),
}));

/** Selector: is the user currently authenticated? */
export const selectIsAuthenticated = (s: AuthState) => s.user !== null;

/** Selector: current user's virtual balance */
export const selectVirtualBalance = (s: AuthState) =>
  s.user?.virtualBalance ?? 0;
