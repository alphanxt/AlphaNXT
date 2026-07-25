/**
 * SectionHeader — Common Layout Component
 *
 * A row with a section title on the left and an optional action link on the right.
 * Used throughout the app to introduce content sections (e.g. "Trending Assets", "See All").
 */

import React from 'react';
import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { useColors } from '@/hooks/useColors';
import { FontFamily, FontSize } from '@/constants/typography';

interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  style?: ViewStyle;
}

export function SectionHeader({
  title,
  actionLabel,
  onAction,
  style,
}: SectionHeaderProps) {
  const colors = useColors();

  return (
    <View style={[styles.container, style]}>
      <Text
        style={[
          styles.title,
          { color: colors.foreground, fontFamily: FontFamily.semiBold },
        ]}
      >
        {title}
      </Text>

      {actionLabel && onAction ? (
        <Pressable onPress={onAction} hitSlop={8}>
          <Text
            style={[
              styles.action,
              { color: colors.primary, fontFamily: FontFamily.medium },
            ]}
          >
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: FontSize.md,
  },
  action: {
    fontSize: FontSize.sm,
  },
});
