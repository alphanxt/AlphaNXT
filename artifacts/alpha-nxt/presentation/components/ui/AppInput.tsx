/**
 * AppInput — Reusable UI Component
 *
 * Themed text input with label, error message, and optional icon.
 * Focus ring animates using Reanimated.
 */

import React, { useState } from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  TextInput,
  type TextInputProps,
  View,
} from 'react-native';
import { useColors } from '@/hooks/useColors';
import { FontFamily, FontSize } from '@/constants/typography';
import { spacing } from '@/constants/spacing';

interface AppInputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: object;
}

export function AppInput({
  label,
  error,
  leftIcon,
  rightIcon,
  containerStyle,
  style,
  onFocus,
  onBlur,
  ...rest
}: AppInputProps) {
  const colors = useColors();
  const [isFocused, setIsFocused] = useState(false);
  const borderAnim = React.useRef(new Animated.Value(0)).current;

  const handleFocus = (e: Parameters<NonNullable<TextInputProps['onFocus']>>[0]) => {
    setIsFocused(true);
    Animated.timing(borderAnim, {
      toValue: 1,
      duration: 150,
      useNativeDriver: false,
    }).start();
    onFocus?.(e);
  };

  const handleBlur = (e: Parameters<NonNullable<TextInputProps['onBlur']>>[0]) => {
    setIsFocused(false);
    Animated.timing(borderAnim, {
      toValue: 0,
      duration: 150,
      useNativeDriver: false,
    }).start();
    onBlur?.(e);
  };

  const borderColor = borderAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [
      error ? colors.destructive : colors.border,
      error ? colors.destructive : colors.primary,
    ],
  });

  return (
    <View style={[styles.container, containerStyle]}>
      {label ? (
        <Text style={[styles.label, { color: colors.mutedForeground, fontFamily: FontFamily.medium }]}>
          {label}
        </Text>
      ) : null}

      <Animated.View
        style={[
          styles.inputWrapper,
          {
            backgroundColor: colors.input,
            borderRadius: colors.radiusSm,
            borderColor,
            borderWidth: 1.5,
          },
        ]}
      >
        {leftIcon ? <View style={styles.icon}>{leftIcon}</View> : null}

        <TextInput
          style={[
            styles.input,
            {
              color: colors.foreground,
              fontFamily: FontFamily.regular,
              flex: 1,
            },
            style,
          ]}
          placeholderTextColor={colors.mutedForeground}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...rest}
        />

        {rightIcon ? <View style={styles.icon}>{rightIcon}</View> : null}
      </Animated.View>

      {error ? (
        <Text style={[styles.error, { color: colors.destructive, fontFamily: FontFamily.regular }]}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[1.5],
  },
  label: {
    fontSize: FontSize.sm,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    paddingHorizontal: spacing[3],
    gap: spacing[2],
  },
  input: {
    fontSize: FontSize.base,
    height: '100%',
  },
  icon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    fontSize: FontSize.xs,
  },
});
