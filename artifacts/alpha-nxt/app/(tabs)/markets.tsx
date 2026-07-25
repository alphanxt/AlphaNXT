/**
 * Markets Tab — Phase 1 Scaffold
 * Full implementation in Phase 3.
 */

import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';
import { AppBadge } from '@/presentation/components/ui/AppBadge';
import { SkeletonCard } from '@/presentation/components/ui/SkeletonLoader';
import { SectionHeader } from '@/presentation/components/common/SectionHeader';
import { FontFamily, FontSize } from '@/constants/typography';
import { spacing, SCREEN_PADDING_H } from '@/constants/spacing';

export default function MarketsScreen() {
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
              Markets
            </Text>
            <Text style={[styles.subtitle, { color: colors.mutedForeground, fontFamily: FontFamily.regular }]}>
              NSE · BSE · Crypto
            </Text>
          </View>
          <AppBadge label="Phase 3" variant="neutral" />
        </View>

        {/* Search placeholder */}
        <View style={[styles.searchBar, { backgroundColor: colors.input, borderColor: colors.border, borderRadius: colors.radiusSm }]}>
          <Feather name="search" size={16} color={colors.mutedForeground} />
          <Text style={[styles.searchText, { color: colors.mutedForeground, fontFamily: FontFamily.regular }]}>
            Search stocks, crypto, ETFs…
          </Text>
        </View>

        {/* Trending skeleton */}
        <SectionHeader title="Trending Assets" style={styles.sectionHeader} />
        <View style={styles.skeletonList}>
          {[0, 1, 2, 3].map((i) => (
            <SkeletonCard key={i} style={styles.skeletonCard} />
          ))}
        </View>

        {/* Phase notice */}
        <View style={[styles.notice, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: colors.radius }]}>
          <Feather name="info" size={16} color={colors.accent} />
          <Text style={[styles.noticeText, { color: colors.mutedForeground, fontFamily: FontFamily.regular }]}>
            Live market data, charts, and asset details will be available in Phase 3. Mock data is ready in{' '}
            <Text style={{ color: colors.primary, fontFamily: FontFamily.medium }}>data/models/AssetModel.ts</Text>.
          </Text>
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
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    height: 46,
    paddingHorizontal: spacing[3],
    borderWidth: 1,
    marginBottom: spacing[5],
  },
  searchText: { fontSize: FontSize.base },
  sectionHeader: { marginBottom: spacing[3] },
  skeletonList: { gap: spacing[3] },
  skeletonCard: {},
  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing[2],
    padding: spacing[3],
    marginTop: spacing[5],
    borderWidth: 1,
  },
  noticeText: { fontSize: FontSize.sm, flex: 1, lineHeight: FontSize.sm * 1.6 },
});
