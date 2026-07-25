/**
 * User Entity — Domain Layer
 *
 * Core user model. Virtual balance starts at ₹1,00,000 for all new users.
 * XP and level are earned through trading activity and learning modules.
 */

export interface User {
  id: string;
  email: string;
  displayName: string;
  photoURL?: string;
  /** Virtual trading balance in INR. Default: 100000 (₹1,00,000) */
  virtualBalance: number;
  /** Experience points earned through trades and learning */
  xp: number;
  /** User level derived from XP (1–50) */
  level: number;
  /** Array of badge IDs earned */
  badges: string[];
  /** Whether the user's email has been verified */
  isEmailVerified: boolean;
  /** Onboarding completion status */
  hasCompletedOnboarding: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/** Initial virtual balance granted to every new user */
export const INITIAL_VIRTUAL_BALANCE = 100000;

/** XP thresholds for each level (index = level - 1) */
export const XP_THRESHOLDS = [
  0, 100, 250, 500, 900, 1400, 2000, 2800, 3800, 5000,
  6500, 8200, 10000, 12200, 14800, 17800, 21200, 25000, 29200, 34000,
] as const;

export function calculateLevel(xp: number): number {
  let level = 1;
  for (let i = 0; i < XP_THRESHOLDS.length; i++) {
    if (xp >= XP_THRESHOLDS[i]) level = i + 1;
    else break;
  }
  return Math.min(level, 50);
}
