/**
 * AlphaNXT Design Tokens
 *
 * Premium fintech color system with dark mode as default.
 * Mint teal (#00E5B3) as the primary gain/action color on deep navy.
 * Electric indigo (#6C63FF) for AI coach & accent features.
 *
 * Usage: import { useColors } from '@/hooks/useColors'
 */

const colors = {
  dark: {
    // Surfaces
    background: '#080C14',      // Deep navy — main app background
    surface: '#0E1525',         // Slightly elevated surface
    card: '#141D30',            // Card backgrounds
    cardElevated: '#1A2540',    // Elevated/hover card state

    // Brand
    primary: '#00E5B3',         // Mint teal — gains, primary CTA
    primaryForeground: '#080C14',
    accent: '#6C63FF',          // Electric indigo — AI coach, highlights
    accentForeground: '#FFFFFF',

    // Semantic
    gain: '#00E5B3',            // Positive price movement
    loss: '#FF4F5A',            // Negative price movement
    warning: '#FFB547',         // Warning / caution

    // Text
    foreground: '#FFFFFF',      // Primary text
    mutedForeground: '#7A90B5', // Secondary / placeholder text

    // Interactive
    muted: '#141D30',
    secondary: '#1A2540',
    secondaryForeground: '#7A90B5',
    destructive: '#FF4F5A',
    destructiveForeground: '#FFFFFF',

    // Chrome
    border: '#1E2D4A',
    input: '#141D30',
  },

  light: {
    // Surfaces
    background: '#F5F8FF',
    surface: '#FFFFFF',
    card: '#FFFFFF',
    cardElevated: '#EEF3FF',

    // Brand
    primary: '#00BFA5',
    primaryForeground: '#FFFFFF',
    accent: '#5C54E0',
    accentForeground: '#FFFFFF',

    // Semantic
    gain: '#00A691',
    loss: '#E53935',
    warning: '#D97706',

    // Text
    foreground: '#080C14',
    mutedForeground: '#5E738A',

    // Interactive
    muted: '#EEF3FF',
    secondary: '#EEF3FF',
    secondaryForeground: '#080C14',
    destructive: '#E53935',
    destructiveForeground: '#FFFFFF',

    // Chrome
    border: '#D8E3F0',
    input: '#E8EDF6',
  },

  // Shared tokens (not theme-specific)
  radius: 16,
  radiusSm: 10,
  radiusLg: 24,
  radiusFull: 9999,
} as const;

export default colors;
