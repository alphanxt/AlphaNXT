/**
 * AppBadge — Reusable UI Component
 *
 * Small status / label badge.
 * Variants: gain (green) | loss (red) | neutral | accent | warning
 */

import React from 'react';
import { StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { FontFamily, FontSize } from '@/constants/typography';

export type BadgeVariant = 'gain' | 'loss' | 'neutral' | 'accent' | 'warning';

interface AppBadgeProps {
  label: string;
  variant?: BadgeVariant;
  style?: ViewStyle;
}

export function AppBadge({ label, variant = 'neutral', style }: AppBadgeProps) {
  const colors = useColors();

  const { bg, text } = getColors(variant, colors);

  return (
    <View style={[styles.badge, { backgroundColor: bg, borderRadius: colors.radiusFull }, style]}>
      <Text style={[styles.label, { color: text, fontFamily: FontFamily.semiBold }]}>
        {label}
      </Text>
    </View>
  );
}

function getColors(
  variant: BadgeVariant,
  colors: ReturnType<typeof useColors>,
): { bg: string; text: string } {
  switch (variant) {
    case 'gain':
      return { bg: `${colors.gain}22`, text: colors.gain };
    case 'loss':
      return { bg: `${colors.loss}22`, text: colors.loss };
    case 'accent':
      return { bg: `${colors.accent}22`, text: colors.accent };
    case 'warning':
      return { bg: `${colors.warning}22`, text: colors.warning };
    case 'neutral':
    default:
      return { bg: colors.muted, text: colors.mutedForeground };
  }
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  label: {
    fontSize: FontSize.xs,
    letterSpacing: 0.2,
  },
});
