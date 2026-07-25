/**
 * GlassCard — Reusable UI Component
 *
 * A card with a translucent glass-morphism effect.
 * - iOS / Android: BlurView with semi-transparent overlay
 * - Web: CSS backdrop-filter equivalent via opacity
 *
 * Use for hero cards, balance displays, and featured sections.
 */

import React from 'react';
import { Platform, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { useColors } from '@/hooks/useColors';
import { spacing } from '@/constants/spacing';

interface GlassCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  intensity?: number;
  padding?: number;
  borderRadius?: number;
}

export function GlassCard({
  children,
  style,
  intensity = 20,
  padding = spacing[4],
  borderRadius,
}: GlassCardProps) {
  const colors = useColors();
  const radius = borderRadius ?? colors.radius;

  const containerStyle: ViewStyle = {
    borderRadius: radius,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: `${colors.primary}18`,
  };

  if (Platform.OS === 'web') {
    // Web fallback — BlurView doesn't work on web
    return (
      <View
        style={[
          containerStyle,
          { backgroundColor: `${colors.card}E6`, padding },
          style,
        ]}
      >
        {children}
      </View>
    );
  }

  return (
    <View style={[containerStyle, style]}>
      <BlurView intensity={intensity} tint="dark" style={[StyleSheet.absoluteFill]} />
      <View
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: `${colors.cardElevated}99` },
        ]}
      />
      <View style={{ padding }}>{children}</View>
    </View>
  );
}
