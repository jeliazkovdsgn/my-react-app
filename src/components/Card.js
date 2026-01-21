import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius, spacing, shadows } from '../utils/theme';

export const Card = ({ children, style, gradient, gradientColors }) => {
  if (gradient) {
    return (
      <LinearGradient
        colors={gradientColors || colors.gradients.primary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.card, style]}
      >
        {children}
      </LinearGradient>
    );
  }

  return <View style={[styles.card, style]}>{children}</View>;
};

export const StatCard = ({ title, value, unit, icon, color, trend, trendValue }) => (
  <View style={[styles.statCard]}>
    <View style={styles.statHeader}>
      <View style={[styles.iconContainer, { backgroundColor: `${color}20` }]}>
        <Ionicons name={icon} size={20} color={color} />
      </View>
      {trend && (
        <View style={styles.trendContainer}>
          <Ionicons
            name={trend === 'up' ? 'trending-up' : 'trending-down'}
            size={14}
            color={trend === 'up' ? colors.success : colors.error}
          />
          <Text style={[styles.trendText, { color: trend === 'up' ? colors.success : colors.error }]}>
            {trendValue}
          </Text>
        </View>
      )}
    </View>
    <Text style={styles.statValue}>
      {value}
      {unit && <Text style={styles.statUnit}> {unit}</Text>}
    </Text>
    <Text style={styles.statTitle}>{title}</Text>
  </View>
);

export const FeatureCard = ({ title, description, icon, color, onPress, duration }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
    <LinearGradient
      colors={[`${color}30`, `${color}10`]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.featureCard}
    >
      <View style={[styles.featureIconContainer, { backgroundColor: `${color}30` }]}>
        <Ionicons name={icon} size={28} color={color} />
      </View>
      <View style={styles.featureContent}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureDescription} numberOfLines={2}>{description}</Text>
        {duration && (
          <View style={styles.durationContainer}>
            <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
            <Text style={styles.durationText}>{duration}</Text>
          </View>
        )}
      </View>
      <Ionicons name="chevron-forward" size={24} color={colors.textMuted} />
    </LinearGradient>
  </TouchableOpacity>
);

export const QuoteCard = ({ quote, author }) => (
  <LinearGradient
    colors={colors.gradients.primary}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 1 }}
    style={styles.quoteCard}
  >
    <Ionicons name="chatbubble-outline" size={32} color="rgba(255,255,255,0.3)" style={styles.quoteIcon} />
    <Text style={styles.quoteText}>"{quote}"</Text>
    <Text style={styles.quoteAuthor}>— {author}</Text>
  </LinearGradient>
);

export const ProgressRing = ({ progress, size = 80, strokeWidth = 8, color }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={styles.progressRingBackground}>
        <Text style={styles.progressRingText}>{Math.round(progress)}%</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.medium,
  },
  statCard: {
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    minWidth: 140,
    ...shadows.small,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  trendText: {
    fontSize: 12,
    fontWeight: '600',
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  statUnit: {
    fontSize: 14,
    fontWeight: 'normal',
    color: colors.textSecondary,
  },
  statTitle: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  featureIconContainer: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  durationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
    gap: 4,
  },
  durationText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  quoteCard: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.medium,
  },
  quoteIcon: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
  },
  quoteText: {
    fontSize: 16,
    fontStyle: 'italic',
    color: colors.text,
    lineHeight: 24,
    marginBottom: spacing.sm,
  },
  quoteAuthor: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'right',
  },
  progressRingBackground: {
    width: '100%',
    height: '100%',
    borderRadius: 999,
    backgroundColor: colors.backgroundCard,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.primary,
  },
  progressRingText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
});
