/**
 * Paper Trade Tab — Phase 1 Scaffold
 * Full implementation in Phase 4.
 */

import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useColors } from '@/hooks/useColors';
import { AppBadge } from '@/presentation/components/ui/AppBadge';
import { AppCard } from '@/presentation/components/ui/AppCard';
import { FontFamily, FontSize } from '@/constants/typography';
import { spacing, SCREEN_PADDING_H } from '@/constants/spacing';

const ORDER_TYPES = [
  { icon: 'zap' as const, label: 'Market Order', desc: 'Buy / sell at current price' },
  { icon: 'sliders' as const, label: 'Limit Order', desc: 'Set your target price' },
  { icon: 'shield' as const, label: 'Stop Loss', desc: 'Cap your downside risk' },
  { icon: 'target' as const, label: 'Take Profit', desc: 'Lock in your gains' },
];

export default function TradeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const webTop = Platform.OS === 'web' ? 67 : 0;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Subtle accent glow */}
      <LinearGradient
        colors={[`${colors.accent}10`, colors.background]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 0.4 }}
        pointerEvents="none"
      />

      <View
        style={[
          styles.content,
          { paddingTop: insets.top + spacing[4] + webTop, paddingHorizontal: SCREEN_PADDING_H },
        ]}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.title, { color: colors.foreground, fontFamily: FontFamily.bold }]}>
              Paper Trade
            </Text>
            <Text style={[styles.subtitle, { color: colors.mutedForeground, fontFamily: FontFamily.regular }]}>
              Risk-free · ₹1,00,000 virtual balance
            </Text>
          </View>
          <AppBadge label="Phase 4" variant="neutral" />
        </View>

        {/* AI Coach notice */}
        <View style={[styles.aiCard, { backgroundColor: `${colors.accent}18`, borderColor: `${colors.accent}40`, borderRadius: colors.radius }]}>
          <Feather name="cpu" size={18} color={colors.accent} />
          <View style={styles.aiText}>
            <Text style={[styles.aiTitle, { color: colors.foreground, fontFamily: FontFamily.semiBold }]}>
              AI Trading Coach Ready
            </Text>
            <Text style={[styles.aiDesc, { color: colors.mutedForeground, fontFamily: FontFamily.regular }]}>
              Your trades will be analysed and explained to help you improve.
            </Text>
          </View>
        </View>

        {/* Order types */}
        <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: FontFamily.semiBold }]}>
          Order Types
        </Text>
        <View style={styles.orderGrid}>
          {ORDER_TYPES.map((ot) => (
            <AppCard key={ot.label} style={styles.orderCard}>
              <View style={[styles.orderIcon, { backgroundColor: `${colors.primary}18`, borderRadius: colors.radiusSm }]}>
                <Feather name={ot.icon} size={18} color={colors.primary} />
              </View>
              <Text style={[styles.orderLabel, { color: colors.foreground, fontFamily: FontFamily.semiBold }]}>
                {ot.label}
              </Text>
              <Text style={[styles.orderDesc, { color: colors.mutedForeground, fontFamily: FontFamily.regular }]}>
                {ot.desc}
              </Text>
            </AppCard>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1 },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: spacing[4],
  },
  title: { fontSize: FontSize['2xl'] },
  subtitle: { fontSize: FontSize.sm, marginTop: 2 },
  aiCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing[3],
    padding: spacing[4],
    borderWidth: 1,
    marginBottom: spacing[5],
  },
  aiText: { flex: 1 },
  aiTitle: { fontSize: FontSize.base, marginBottom: spacing[1] },
  aiDesc: { fontSize: FontSize.sm, lineHeight: FontSize.sm * 1.6 },
  sectionTitle: { fontSize: FontSize.md, marginBottom: spacing[3] },
  orderGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[3] },
  orderCard: { width: '47%' },
  orderIcon: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center', marginBottom: spacing[2] },
  orderLabel: { fontSize: FontSize.base, marginBottom: spacing[1] },
  orderDesc: { fontSize: FontSize.xs, lineHeight: FontSize.xs * 1.6 },
});
