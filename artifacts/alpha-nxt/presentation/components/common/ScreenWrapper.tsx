/**
 * ScreenWrapper — Common Layout Component
 *
 * Provides consistent background, safe-area, and optional scroll behaviour
 * for all screens. Handles web top inset (67px) automatically.
 */

import React from 'react';
import {
  Platform,
  ScrollView,
  StyleSheet,
  View,
  type ViewStyle,
  type ScrollViewProps,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { spacing, SCREEN_PADDING_H } from '@/constants/spacing';

interface ScreenWrapperProps {
  children: React.ReactNode;
  /** Wrap content in a ScrollView */
  scrollable?: boolean;
  /** Horizontal padding (default 16) */
  paddingH?: number;
  /** Extra top padding beyond safe area */
  paddingTop?: number;
  /** Pass ScrollView props when scrollable=true */
  scrollProps?: ScrollViewProps;
  style?: ViewStyle;
  contentStyle?: ViewStyle;
}

export function ScreenWrapper({
  children,
  scrollable = false,
  paddingH = SCREEN_PADDING_H,
  paddingTop = 0,
  scrollProps,
  style,
  contentStyle,
}: ScreenWrapperProps) {
  const colors = useColors();
  const insets = useSafeAreaInsets();

  // Web-only top inset: add 67px for the browser status bar area
  const webTopInset = Platform.OS === 'web' ? 67 : 0;

  const outerStyle: ViewStyle = {
    flex: 1,
    backgroundColor: colors.background,
  };

  const innerStyle: ViewStyle = {
    paddingHorizontal: paddingH,
    paddingTop: insets.top + paddingTop + webTopInset,
    paddingBottom: insets.bottom + spacing[6],
  };

  if (scrollable) {
    return (
      <View style={[outerStyle, style]}>
        <ScrollView
          contentContainerStyle={[innerStyle, contentStyle]}
          showsVerticalScrollIndicator={false}
          {...scrollProps}
        >
          {children}
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={[outerStyle, style]}>
      <View style={[styles.content, innerStyle, contentStyle]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
});
