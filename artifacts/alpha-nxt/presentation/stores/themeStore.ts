/**
 * ThemeStore — Presentation Layer (Zustand)
 *
 * Manages the user's colour-scheme preference.
 * 'system' respects the device setting; 'dark'/'light' override it.
 *
 * Persisted to AsyncStorage so the preference survives app restarts.
 */

import { create } from 'zustand';
import { AsyncStorageSource, STORAGE_KEYS } from '@/data/sources/local/asyncStorageSource';

export type ThemePreference = 'dark' | 'light' | 'system';

interface ThemeState {
  /** The user's stored preference (default: 'dark' for premium dark mode) */
  preference: ThemePreference;
  /** Whether the preference has been loaded from storage */
  isHydrated: boolean;
  /** Update preference and persist to AsyncStorage */
  setPreference: (pref: ThemePreference) => Promise<void>;
  /** Load persisted preference from AsyncStorage on app start */
  hydrate: () => Promise<void>;
}

export const useThemeStore = create<ThemeState>((set) => ({
  preference: 'dark',
  isHydrated: false,

  setPreference: async (preference) => {
    set({ preference });
    await AsyncStorageSource.set(STORAGE_KEYS.THEME_PREFERENCE, preference);
  },

  hydrate: async () => {
    const stored = await AsyncStorageSource.get<ThemePreference>(
      STORAGE_KEYS.THEME_PREFERENCE,
    );
    set({
      preference: stored ?? 'dark',
      isHydrated: true,
    });
  },
}));
