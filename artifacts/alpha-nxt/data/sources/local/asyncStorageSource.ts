/**
 * AsyncStorageSource — Data Layer
 *
 * Thin wrapper around AsyncStorage providing type-safe get/set/remove.
 * Used for caching, offline-first data, and persisting user preferences.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

/** All AsyncStorage keys used across the app — centralised to avoid collisions */
export const STORAGE_KEYS = {
  THEME_PREFERENCE: '@alphanxt/theme_preference',
  USER_CACHE: '@alphanxt/user_cache',
  PORTFOLIO_CACHE: '@alphanxt/portfolio_cache',
  WATCHLIST: '@alphanxt/watchlist',
  TRADE_HISTORY: '@alphanxt/trade_history',
  ONBOARDING_COMPLETE: '@alphanxt/onboarding_complete',
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];

export class AsyncStorageSource {
  /** Retrieve and deserialise a JSON value, or null if absent / corrupt */
  static async get<T>(key: StorageKey | string): Promise<T | null> {
    try {
      const raw = await AsyncStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  }

  /** Serialise and store a value */
  static async set<T>(key: StorageKey | string, value: T): Promise<void> {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Silently fail — storage is used for caching, not critical data
    }
  }

  /** Remove a single key */
  static async remove(key: StorageKey | string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch {
      // Silently fail
    }
  }

  /** Remove multiple keys at once */
  static async multiRemove(keys: Array<StorageKey | string>): Promise<void> {
    try {
      await AsyncStorage.multiRemove(keys);
    } catch {
      // Silently fail
    }
  }

  /** Wipe all AlphaNXT keys (used on sign-out) */
  static async clearAll(): Promise<void> {
    const keys = Object.values(STORAGE_KEYS);
    await AsyncStorageSource.multiRemove(keys);
  }
}
