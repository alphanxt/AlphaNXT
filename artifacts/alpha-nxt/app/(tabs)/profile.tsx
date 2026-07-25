/**
 * Profile Tab — Phase 1 Scaffold
 * Full implementation in Phase 7.
 */

import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useColors } from '@/hooks/useColors';
import { AppBadge } from '@/presentation/components/ui/AppBadge';
import { AppCard } from '@/presentation/components/ui/AppCard';
import { FontFamily, FontSize } from '@/constants/typography';
import { spacing, SCREEN_PADDING_H } from '@/constants/spacing';

const SETTINGS = [
  { icon: 'bell' as const, label: 'Notifications' },
  { icon: 'moon' as const, label: 'Dark Mode (Default On)' },
  { icon: 'shield' as const, label: 'Security' },
  { icon: 'help-circle' as const, label: 'Help & Support' },
  { icon: 'info' as const, label: 'About AlphaNXT' },
  { icon: 'log-out' as const, label: 'Sign Out', danger: true },
];

export default function ProfileScreen() {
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
          <Text style={[styles.title, { color: colors.foreground, fontFamily: FontFamily.bold }]}>
            Profile
          </Text>
          <AppBadge label="Phase 7" variant="neutral" />
        </View>

        {/* Avatar placeholder */}
        <View style={styles.avatarSection}>
          <View style={[styles.avatar, { backgroundColor: colors.cardElevated, borderColor: colors.primary }]}>
            <Text style={[styles.avatarText, { color: colors.primary, fontFamily: FontFamily.bold }]}>AT</Text>
          </View>
          <View>
            <Text style={[styles.userName, { color: colors.foreground, fontFamily: FontFamily.semiBold }]}>
              Alpha Trader
            </Text>
            <Text style={[styles.userEmail, { color: colors.mutedForeground, fontFamily: FontFamily.regular }]}>
              trader@alphanxt.app
            </Text>
            <AppBadge label="Level 1 · Newcomer" variant="gain" style={styles.levelBadge} />
          </View>
        </View>

        {/* Stats row */}
        <View style={[styles.statsCard, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: colors.radius }]}>
          {[
            { label: 'Virtual Balance', value: '₹1,00,000' },
            { label: 'Total Trades', value: '0' },
            { label: 'XP Points', value: '0' },
          ].map((s, i) => (
            <React.Fragment key={s.label}>
              {i > 0 && <View style={[styles.statDivider, { backgroundColor: colors.border }]} />}
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: colors.foreground, fontFamily: FontFamily.bold }]}>{s.value}</Text>
                <Text style={[styles.statLabel, { color: colors.mutedForeground, fontFamily: FontFamily.regular }]}>{s.label}</Text>
              </View>
            </React.Fragment>
          ))}
        </View>

        {/* Settings list */}
        <AppCard style={styles.settingsList} padding={0}>
          {SETTINGS.map((s, i) => (
            <React.Fragment key={s.label}>
              {i > 0 && <View style={[styles.divider, { backgroundColor: colors.border }]} />}
              <View style={[styles.settingRow, { padding: spacing[4] }]}>
                <Feather name={s.icon} size={18} color={s.danger ? colors.destructive : colors.mutedForeground} />
                <Text
                  style={[
                    styles.settingLabel,
                    { color: s.danger ? colors.destructive : colors.foreground, fontFamily: FontFamily.medium },
                  ]}
                >
                  {s.label}
                </Text>
                {!s.danger && <Feather name="chevron-right" size={16} color={colors.mutedForeground} style={styles.chevron} />}
              </View>
            </React.Fragment>
          ))}
        </AppCard>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1 },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing[5],
  },
  title: { fontSize: FontSize['2xl'] },
  avatarSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[4],
    marginBottom: spacing[5],
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: FontSize.xl },
  userName: { fontSize: FontSize.lg },
  userEmail: { fontSize: FontSize.sm, marginTop: 2 },
  levelBadge: { marginTop: spacing[2] },
  statsCard: {
    flexDirection: 'row',
    padding: spacing[4],
    borderWidth: 1,
    marginBottom: spacing[4],
  },
  statItem: { flex: 1, alignItems: 'center', gap: 2 },
  statValue: { fontSize: FontSize.base },
  statLabel: { fontSize: FontSize.xs, textAlign: 'center' },
  statDivider: { width: 1, marginVertical: spacing[1] },
  settingsList: { overflow: 'hidden' },
  settingRow: { flexDirection: 'row', alignItems: 'center', gap: spacing[3] },
  settingLabel: { flex: 1, fontSize: FontSize.base },
  chevron: { marginLeft: 'auto' },
  divider: { height: 1 },
});
