/**
 * AppCard — Reusable UI Component
 *
 * Standard card with optional press feedback.
 * Variants: default (card bg) | elevated | transparent
 */

import React from 'react';
import {
  type ViewStyle,
  type StyleProp,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useColors } from '@/hooks/useColors';
import { spacing } from '@/constants/spacing';

export type CardVariant = 'default' | 'elevated' | 'transparent';

interface AppCardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  padding?: number;
  testID?: string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function AppCard({
  children,
  variant = 'default',
  onPress,
  style,
  padding = spacing[4],
  testID,
}: AppCardProps) {
  const colors = useColors();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (onPress) scale.value = withSpring(0.98, { damping: 15, stiffness: 300 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  };

  const handlePress = () => {
    if (!onPress) return;
    Haptics.selectionAsync();
    onPress();
  };

  const bg =
    variant === 'elevated'
      ? colors.cardElevated
      : variant === 'transparent'
      ? 'transparent'
      : colors.card;

  const cardStyle: ViewStyle = {
    backgroundColor: bg,
    borderRadius: colors.radius,
    padding,
    borderWidth: variant === 'transparent' ? 0 : 1,
    borderColor: colors.border,
  };

  if (onPress) {
    return (
      <AnimatedPressable
        style={[animatedStyle, cardStyle, style]}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={handlePress}
        testID={testID}
      >
        {children}
      </AnimatedPressable>
    );
  }

  return (
    <Animated.View style={[cardStyle, style]} testID={testID}>
      {children}
    </Animated.View>
  );
}
