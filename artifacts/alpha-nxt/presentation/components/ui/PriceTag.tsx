/**
 * PriceTag — Reusable UI Component
 *
 * Displays a price with an optional change indicator (amount + percentage).
 * Automatically coloured green (gain) or red (loss).
 */

import React from 'react';
import { StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';
import { FontFamily, FontSize } from '@/constants/typography';

interface PriceTagProps {
  price: number;
  change?: number;
  changePercent?: number;
  currency?: string;
  priceSize?: number;
  showArrow?: boolean;
  style?: ViewStyle;
}

export function PriceTag({
  price,
  change,
  changePercent,
  currency = '₹',
  priceSize = FontSize.lg,
  showArrow = true,
  style,
}: PriceTagProps) {
  const colors = useColors();

  const isPositive = (changePercent ?? change ?? 0) >= 0;
  const changeColor = isPositive ? colors.gain : colors.loss;

  const formattedPrice = price >= 1000
    ? `${currency}${price.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
    : `${currency}${price.toFixed(2)}`;

  return (
    <View style={[styles.container, style]}>
      <Text
        style={[
          styles.price,
          {
            color: colors.foreground,
            fontSize: priceSize,
            fontFamily: FontFamily.bold,
          },
        ]}
      >
        {formattedPrice}
      </Text>

      {(change !== undefined || changePercent !== undefined) && (
        <View style={styles.changeRow}>
          {showArrow && (
            <Feather
              name={isPositive ? 'trending-up' : 'trending-down'}
              size={12}
              color={changeColor}
            />
          )}
          {change !== undefined && (
            <Text style={[styles.changeText, { color: changeColor, fontFamily: FontFamily.medium }]}>
              {isPositive ? '+' : ''}
              {currency}{Math.abs(change).toFixed(2)}
            </Text>
          )}
          {changePercent !== undefined && (
            <Text style={[styles.changeText, { color: changeColor, fontFamily: FontFamily.medium }]}>
              ({isPositive ? '+' : ''}{changePercent.toFixed(2)}%)
            </Text>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 2,
  },
  price: {
    letterSpacing: -0.5,
  },
  changeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  changeText: {
    fontSize: FontSize.sm,
  },
});
