/**
 * Learn Tab — Phase 1 Scaffold
 * Full implementation in Phase 6.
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

const LEVELS = [
  {
    icon: 'star' as const,
    level: 'Beginner',
    desc: 'Market basics, order types & risk',
    lessons: 12,
    color: '#00E5B3',
  },
  {
    icon: 'trending-up' as const,
    level: 'Intermediate',
    desc: 'Technical analysis & indicators',
    lessons: 18,
    color: '#6C63FF',
  },
  {
    icon: 'zap' as const,
    level: 'Advanced',
    desc: 'Options, futures & strategies',
    lessons: 24,
    color: '#FFB547',
  },
];

export default function LearnScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const webTop = Platform.OS === 'web' ? 67 : 0;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Warm glow for learning */}
      <LinearGradient
        colors={[`${colors.warning}10`, colors.background]}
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
              Learn
            </Text>
            <Text style={[styles.subtitle, { color: colors.mutedForeground, fontFamily: FontFamily.regular }]}>
              Trade smarter every day
            </Text>
          </View>
          <AppBadge label="Phase 6" variant="neutral" />
        </View>

        {/* XP progress bar placeholder */}
        <View style={[styles.xpCard, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: colors.radius }]}>
          <View style={styles.xpHeader}>
            <View style={styles.xpLeft}>
              <Text style={[styles.xpLevel, { color: colors.foreground, fontFamily: FontFamily.bold }]}>Level 1</Text>
              <Text style={[styles.xpPoints, { color: colors.mutedForeground, fontFamily: FontFamily.regular }]}>0 / 100 XP</Text>
            </View>
            <AppBadge label="Newcomer" variant="accent" />
          </View>
          <View style={[styles.progressBg, { backgroundColor: colors.muted }]}>
            <View style={[styles.progressFill, { backgroundColor: colors.primary, width: '0%' }]} />
          </View>
        </View>

        {/* Learning levels */}
        <Text style={[styles.sectionTitle, { color: colors.foreground, fontFamily: FontFamily.semiBold }]}>
          Learning Tracks
        </Text>
        <View style={styles.levels}>
          {LEVELS.map((l) => (
            <AppCard key={l.level} style={styles.levelCard}>
              <View style={styles.levelRow}>
                <View style={[styles.levelIcon, { backgroundColor: `${l.color}18`, borderRadius: colors.radiusSm }]}>
                  <Feather name={l.icon} size={20} color={l.color} />
                </View>
                <View style={styles.levelText}>
                  <Text style={[styles.levelName, { color: colors.foreground, fontFamily: FontFamily.semiBold }]}>
                    {l.level}
                  </Text>
                  <Text style={[styles.levelDesc, { color: colors.mutedForeground, fontFamily: FontFamily.regular }]}>
                    {l.desc}
                  </Text>
                </View>
                <Text style={[styles.lessonCount, { color: colors.mutedForeground, fontFamily: FontFamily.medium }]}>
                  {l.lessons} lessons
                </Text>
              </View>
            </AppCard>
          ))}
        </View>

        {/* Gamification note */}
        <View style={styles.gamRow}>
          {(['award', 'check-square', 'file-text'] as const).map((icon, i) => (
            <View
              key={i}
              style={[styles.gamChip, { backgroundColor: colors.card, borderColor: colors.border, borderRadius: colors.radiusSm }]}
            >
              <Feather name={icon} size={14} color={colors.mutedForeground} />
              <Text style={[styles.gamLabel, { color: colors.mutedForeground, fontFamily: FontFamily.medium }]}>
                {['Badges', 'Quizzes', 'Certs'][i]}
              </Text>
            </View>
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
  xpCard: { padding: spacing[4], borderWidth: 1, marginBottom: spacing[5], gap: spacing[3] },
  xpHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  xpLeft: { gap: 2 },
  xpLevel: { fontSize: FontSize.lg },
  xpPoints: { fontSize: FontSize.xs },
  progressBg: { height: 6, borderRadius: 3 },
  progressFill: { height: 6, borderRadius: 3 },
  sectionTitle: { fontSize: FontSize.md, marginBottom: spacing[3] },
  levels: { gap: spacing[3], marginBottom: spacing[4] },
  levelCard: {},
  levelRow: { flexDirection: 'row', alignItems: 'center', gap: spacing[3] },
  levelIcon: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  levelText: { flex: 1 },
  levelName: { fontSize: FontSize.base },
  levelDesc: { fontSize: FontSize.xs, marginTop: 2 },
  lessonCount: { fontSize: FontSize.xs },
  gamRow: { flexDirection: 'row', gap: spacing[2] },
  gamChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[1.5],
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[1.5],
    borderWidth: 1,
  },
  gamLabel: { fontSize: FontSize.xs },
});
