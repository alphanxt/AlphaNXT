/**
 * AppButton — Reusable UI Component
 *
 * Variants: primary | secondary | ghost | danger
 * Features: Reanimated press scale, expo-haptics feedback, disabled state.
 */

import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useColors } from '@/hooks/useColors';
import { FontFamily, FontSize } from '@/constants/typography';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface AppButtonProps extends Omit<PressableProps, 'style'> {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  style?: ViewStyle;
  labelStyle?: TextStyle;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function AppButton({
  label,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  style,
  labelStyle,
  disabled,
  onPress,
  ...rest
}: AppButtonProps) {
  const colors = useColors();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, { damping: 15, stiffness: 300 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  };

  const handlePress = (e: Parameters<NonNullable<PressableProps['onPress']>>[0]) => {
    if (disabled || isLoading) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress?.(e);
  };

  const containerStyles: ViewStyle[] = [
    styles.base,
    sizeStyles[size],
    { borderRadius: colors.radius },
  ];

  const labelColor = getLabelColor(variant, colors);
  const bgColor = getBgColor(variant, colors);

  if (variant === 'ghost') {
    containerStyles.push({ backgroundColor: 'transparent' });
  } else if (variant === 'secondary') {
    containerStyles.push({ backgroundColor: colors.secondary, borderWidth: 1, borderColor: colors.border });
  } else if (variant === 'danger') {
    containerStyles.push({ backgroundColor: colors.destructive });
  } else {
    containerStyles.push({ backgroundColor: bgColor });
  }

  if (disabled || isLoading) {
    containerStyles.push({ opacity: 0.5 });
  }

  return (
    <AnimatedPressable
      style={[animatedStyle, ...containerStyles, style]}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      disabled={disabled || isLoading}
      {...rest}
    >
      {isLoading ? (
        <ActivityIndicator size="small" color={labelColor} />
      ) : (
        <>
          {leftIcon}
          <Text
            style={[
              styles.label,
              sizeLabelStyles[size],
              { color: labelColor, fontFamily: FontFamily.semiBold },
              labelStyle,
            ]}
          >
            {label}
          </Text>
          {rightIcon}
        </>
      )}
    </AnimatedPressable>
  );
}

function getBgColor(variant: ButtonVariant, colors: ReturnType<typeof useColors>): string {
  switch (variant) {
    case 'primary': return colors.primary;
    case 'secondary': return colors.secondary;
    case 'danger': return colors.destructive;
    case 'ghost': return 'transparent';
  }
}

function getLabelColor(variant: ButtonVariant, colors: ReturnType<typeof useColors>): string {
  switch (variant) {
    case 'primary': return colors.primaryForeground;
    case 'secondary': return colors.secondaryForeground;
    case 'danger': return colors.destructiveForeground;
    case 'ghost': return colors.primary;
  }
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  label: {
    letterSpacing: 0.1,
  },
});

const sizeStyles: Record<ButtonSize, ViewStyle> = {
  sm: { height: 36, paddingHorizontal: 16 },
  md: { height: 48, paddingHorizontal: 20 },
  lg: { height: 56, paddingHorizontal: 24 },
};

const sizeLabelStyles: Record<ButtonSize, TextStyle> = {
  sm: { fontSize: FontSize.sm },
  md: { fontSize: FontSize.base },
  lg: { fontSize: FontSize.md },
};
