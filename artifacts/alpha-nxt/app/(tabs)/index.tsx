/**
 * Home Tab — Phase 1 Scaffold
 *
 * Demonstrates the design system: premium dark theme, GlassCard,
 * PriceTag, and section layout. Full Home implementation in Phase 2.
 */

import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';
import { GlassCard } from '@/presentation/components/ui/GlassCard';
import { AppBadge } from '@/presentation/components/ui/AppBadge';
import { SectionHeader } from '@/presentation/components/common/SectionHeader';
import { FontFamily, FontSize } from '@/constants/typography';
import { spacing, SCREEN_PADDING_H } from '@/constants/spacing';

const FEATURES = [
  { icon: 'bar-chart-2' as const, label: 'Live Markets' },
  { icon: 'repeat' as const, label: 'Paper Trading' },
  { icon: 'pie-chart' as const, label: 'Portfolio Analytics' },
  { icon: 'cpu' as const, label: 'AI Trading Coach' },
  { icon: 'book-open' as const, label: 'Learning Modules' },
  { icon: 'award' as const, label: 'XP & Badges' },
];

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const webTop = Platform.OS === 'web' ? 67 : 0;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Ambient gradient background */}
      <LinearGradient
        colors={[`${colors.primary}14`, colors.background]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 0.5 }}
        pointerEvents="none"
      />

      <View
        style={[
          styles.content,
          {
            paddingTop: insets.top + spacing[4] + webTop,
            paddingHorizontal: SCREEN_PADDING_H,
          },
        ]}
      >
        {/* Header row */}
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.greeting, { color: colors.mutedForeground, fontFamily: FontFamily.regular }]}>
              Welcome to
            </Text>
            <Text style={[styles.appName, { color: colors.foreground, fontFamily: FontFamily.bold }]}>
              Alpha<Text style={{ color: colors.primary }}>NXT</Text>
            </Text>
          </View>
          <AppBadge label="Phase 1" variant="accent" />
        </View>

        {/* Virtual Balance Card */}
        <GlassCard style={styles.balanceCard}>
          <Text style={[styles.balanceLabel, { color: colors.mutedForeground, fontFamily: FontFamily.medium }]}>
            Virtual Balance
          </Text>
          <Text style={[styles.balanceAmount, { color: colors.foreground, fontFamily: FontFamily.bold }]}>
            ₹1,00,000
          </Text>
          <View style={styles.balanceFooter}>
            <View style={[styles.dot, { backgroundColor: colors.gain }]} />
            <Text style={[styles.balanceNote, { color: colors.mutedForeground, fontFamily: FontFamily.regular }]}>
              Paper trading — no real money
            </Text>
          </View>
        </GlassCard>

        {/* Phase 1 status */}
        <View style={[styles.statusCard, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: colors.radius }]}>
          <View style={styles.statusHeader}>
            <Feather name="check-circle" size={18} color={colors.gain} />
            <Text style={[styles.statusTitle, { color: colors.foreground, fontFamily: FontFamily.semiBold }]}>
              Phase 1 Complete
            </Text>
          </View>
          <Text style={[styles.statusDesc, { color: colors.mutedForeground, fontFamily: FontFamily.regular }]}>
            Clean Architecture, Design System, Navigation & State Management are set up. Type{' '}
            <Text style={{ color: colors.primary, fontFamily: FontFamily.semiBold }}>Continue</Text>
            {' '}to build Phase 2.
          </Text>
        </View>

        {/* Features grid */}
        <SectionHeader title="Coming Features" style={styles.sectionHeader} />
        <View style={styles.grid}>
          {FEATURES.map((f) => (
            <FeatureChip key={f.label} icon={f.icon} label={f.label} />
          ))}
        </View>
      </View>
    </View>
  );
}

function FeatureChip({ icon, label }: { icon: React.ComponentProps<typeof Feather>['name']; label: string }) {
  const colors = useColors();
  return (
    <View
      style={[
        styles.chip,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          borderRadius: colors.radiusSm,
        },
      ]}
    >
      <Feather name={icon} size={14} color={colors.primary} />
      <Text style={[styles.chipLabel, { color: colors.mutedForeground, fontFamily: FontFamily.medium }]}>
        {label}
      </Text>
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
    marginBottom: spacing[5],
  },
  greeting: { fontSize: FontSize.sm },
  appName: { fontSize: FontSize['2xl'], marginTop: 2 },
  balanceCard: { marginBottom: spacing[4] },
  balanceLabel: { fontSize: FontSize.sm, marginBottom: spacing[1] },
  balanceAmount: { fontSize: FontSize['4xl'], letterSpacing: -1 },
  balanceFooter: { flexDirection: 'row', alignItems: 'center', gap: spacing[1.5], marginTop: spacing[2] },
  dot: { width: 6, height: 6, borderRadius: 3 },
  balanceNote: { fontSize: FontSize.xs },
  statusCard: {
    padding: spacing[4],
    borderWidth: 1,
    gap: spacing[2],
    marginBottom: spacing[5],
  },
  statusHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing[2] },
  statusTitle: { fontSize: FontSize.base },
  statusDesc: { fontSize: FontSize.sm, lineHeight: FontSize.sm * 1.6 },
  sectionHeader: { marginBottom: spacing[3] },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[2] },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[1.5],
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[2],
    borderWidth: 1,
  },
  chipLabel: { fontSize: FontSize.xs },
});
