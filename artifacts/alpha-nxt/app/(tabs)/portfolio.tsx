/**
 * Portfolio Tab — Phase 1 Scaffold
 * Full implementation in Phase 5.
 */

import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';
import { AppBadge } from '@/presentation/components/ui/AppBadge';
import { GlassCard } from '@/presentation/components/ui/GlassCard';
import { Skeleton } from '@/presentation/components/ui/SkeletonLoader';
import { FontFamily, FontSize } from '@/constants/typography';
import { spacing, SCREEN_PADDING_H } from '@/constants/spacing';

const METRICS = [
  { label: 'Total Value', value: '₹1,00,000', change: '+0.00%', positive: true },
  { label: 'Invested', value: '₹0', change: '—', positive: true },
  { label: 'P&L', value: '₹0', change: '0.00%', positive: true },
  { label: 'Win Rate', value: '—', change: '0 trades', positive: true },
];

export default function PortfolioScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const webTop = Platform.OS === 'web' ? 67 : 0;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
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
              Portfolio
            </Text>
            <Text style={[styles.subtitle, { color: colors.mutedForeground, fontFamily: FontFamily.regular }]}>
              Holdings & analytics
            </Text>
          </View>
          <AppBadge label="Phase 5" variant="neutral" />
        </View>

        {/* Summary card */}
        <GlassCard style={styles.summaryCard}>
          <Text style={[styles.summaryLabel, { color: colors.mutedForeground, fontFamily: FontFamily.medium }]}>
            Total Portfolio Value
          </Text>
          <Text style={[styles.summaryValue, { color: colors.foreground, fontFamily: FontFamily.bold }]}>
            ₹1,00,000
          </Text>
          <View style={styles.divider} />
          <View style={styles.metricsGrid}>
            {METRICS.map((m) => (
              <View key={m.label} style={styles.metricItem}>
                <Text style={[styles.metricLabel, { color: colors.mutedForeground, fontFamily: FontFamily.regular }]}>
                  {m.label}
                </Text>
                <Text style={[styles.metricValue, { color: colors.foreground, fontFamily: FontFamily.semiBold }]}>
                  {m.value}
                </Text>
                <Text style={[styles.metricChange, { color: m.positive ? colors.gain : colors.loss, fontFamily: FontFamily.medium }]}>
                  {m.change}
                </Text>
              </View>
            ))}
          </View>
        </GlassCard>

        {/* Chart placeholder */}
        <View style={[styles.chartPlaceholder, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: colors.radius }]}>
          <Feather name="bar-chart-2" size={32} color={colors.mutedForeground} />
          <Text style={[styles.chartLabel, { color: colors.mutedForeground, fontFamily: FontFamily.medium }]}>
            Performance chart — Phase 5
          </Text>
          <View style={styles.skeletonRows}>
            <Skeleton height={8} width="90%" />
            <Skeleton height={8} width="70%" />
            <Skeleton height={8} width="80%" />
          </View>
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
  summaryCard: { marginBottom: spacing[4] },
  summaryLabel: { fontSize: FontSize.sm, marginBottom: spacing[1] },
  summaryValue: { fontSize: FontSize['3xl'], letterSpacing: -1, marginBottom: spacing[3] },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.08)', marginBottom: spacing[3] },
  metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[3] },
  metricItem: { width: '45%' },
  metricLabel: { fontSize: FontSize.xs, marginBottom: 2 },
  metricValue: { fontSize: FontSize.base },
  metricChange: { fontSize: FontSize.xs, marginTop: 2 },
  chartPlaceholder: {
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[2],
    borderWidth: 1,
    padding: spacing[4],
  },
  chartLabel: { fontSize: FontSize.sm },
  skeletonRows: { gap: spacing[2], width: '100%', alignItems: 'center', marginTop: spacing[2] },
});
