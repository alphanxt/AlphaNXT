/**
 * useColors — Design Token Hook
 *
 * Returns the full colour palette for the currently active theme.
 * Respects the user's preference (dark/light/system) from ThemeStore.
 * Falls back to 'dark' (AlphaNXT default) when preference is 'system'
 * and the device scheme cannot be determined.
 */

import { useColorScheme } from 'react-native';
import colors from '@/constants/colors';
import { useThemeStore } from '@/presentation/stores/themeStore';

export function useColors() {
  const systemScheme = useColorScheme();
  const { preference } = useThemeStore();

  // Resolve effective scheme
  const scheme: 'dark' | 'light' =
    preference === 'system'
      ? (systemScheme ?? 'dark')  // Default to dark if system is unknown
      : preference;

  const palette = scheme === 'dark' ? colors.dark : colors.light;

  return {
    ...palette,
    radius: colors.radius,
    radiusSm: colors.radiusSm,
    radiusLg: colors.radiusLg,
    radiusFull: colors.radiusFull,
  };
}
