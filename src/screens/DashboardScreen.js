import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows } from '../utils/theme';
import { RecoveryScore, CircularProgress } from '../components/CircularProgress';
import { StatCard, QuoteCard } from '../components/Card';
import { generateMockWearableData } from '../data/wearableData';
import { getDailyQuote } from '../data/quotes';

export default function DashboardScreen({ navigation }) {
  const [wearableData, setWearableData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [quote, setQuote] = useState(getDailyQuote());

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setWearableData(generateMockWearableData());
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
    setQuote(getDailyQuote());
    setTimeout(() => setRefreshing(false), 1000);
  };

  if (!wearableData) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const { heartRate, hrv, sleep, activity, recovery, training } = wearableData;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good {getGreeting()}</Text>
            <Text style={styles.title}>Recovery Dashboard</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        {/* Recovery Score Card */}
        <LinearGradient
          colors={[colors.backgroundCard, colors.backgroundLight]}
          style={styles.recoveryCard}
        >
          <View style={styles.recoveryHeader}>
            <View>
              <Text style={styles.recoveryTitle}>Recovery Score</Text>
              <Text style={[styles.recoveryStatus, { color: recovery.recommendation.color }]}>
                {recovery.recommendation.level} Recovery
              </Text>
            </View>
            <RecoveryScore score={recovery.score} size={120} />
          </View>
          <View style={styles.recommendationBox}>
            <Ionicons name="bulb-outline" size={20} color={colors.warning} />
            <Text style={styles.recommendationText}>{recovery.recommendation.message}</Text>
          </View>
        </LinearGradient>

        {/* Quick Stats */}
        <Text style={styles.sectionTitle}>Today's Stats</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.statsScroll}
          contentContainerStyle={styles.statsContainer}
        >
          <StatCard
            title="Heart Rate"
            value={heartRate.current}
            unit="bpm"
            icon="heart"
            color={colors.error}
            trend={heartRate.current > heartRate.resting + 10 ? 'up' : 'down'}
            trendValue={`${Math.abs(heartRate.current - heartRate.resting)} from resting`}
          />
          <StatCard
            title="HRV"
            value={hrv.current}
            unit="ms"
            icon="pulse"
            color={colors.primary}
            trend={hrv.trend}
            trendValue={`${Math.abs(hrv.current - hrv.average)} avg`}
          />
          <StatCard
            title="Sleep"
            value={sleep.lastNight.duration}
            unit="hrs"
            icon="moon"
            color={colors.meditation}
            trend={parseFloat(sleep.lastNight.duration) >= 7 ? 'up' : 'down'}
            trendValue={`${sleep.lastNight.quality}% quality`}
          />
          <StatCard
            title="Steps"
            value={activity.steps.toLocaleString()}
            icon="footsteps"
            color={colors.success}
            trend={activity.steps >= activity.stepsGoal ? 'up' : 'down'}
            trendValue={`${Math.round((activity.steps / activity.stepsGoal) * 100)}% goal`}
          />
        </ScrollView>

        {/* Activity Progress */}
        <Text style={styles.sectionTitle}>Activity Progress</Text>
        <View style={styles.activityCard}>
          <View style={styles.activityItem}>
            <CircularProgress
              size={70}
              strokeWidth={8}
              progress={(activity.steps / activity.stepsGoal) * 100}
              color={colors.success}
            />
            <Text style={styles.activityLabel}>Steps</Text>
            <Text style={styles.activityValue}>{activity.steps.toLocaleString()}/{activity.stepsGoal.toLocaleString()}</Text>
          </View>
          <View style={styles.activityItem}>
            <CircularProgress
              size={70}
              strokeWidth={8}
              progress={(activity.calories / activity.caloriesGoal) * 100}
              color={colors.warning}
            />
            <Text style={styles.activityLabel}>Calories</Text>
            <Text style={styles.activityValue}>{activity.calories}/{activity.caloriesGoal}</Text>
          </View>
          <View style={styles.activityItem}>
            <CircularProgress
              size={70}
              strokeWidth={8}
              progress={(activity.activeMinutes / activity.activeMinutesGoal) * 100}
              color={colors.primary}
            />
            <Text style={styles.activityLabel}>Active</Text>
            <Text style={styles.activityValue}>{activity.activeMinutes}/{activity.activeMinutesGoal} min</Text>
          </View>
        </View>

        {/* Last Workout */}
        <Text style={styles.sectionTitle}>Last Workout</Text>
        <TouchableOpacity style={styles.workoutCard} activeOpacity={0.8}>
          <View style={styles.workoutIconContainer}>
            <Ionicons name="fitness" size={28} color={colors.primary} />
          </View>
          <View style={styles.workoutInfo}>
            <Text style={styles.workoutType}>{training.lastWorkout.type}</Text>
            <Text style={styles.workoutDetails}>
              {training.lastWorkout.duration} min • {training.lastWorkout.caloriesBurned} cal
            </Text>
          </View>
          <View style={styles.workoutStats}>
            <Text style={styles.workoutHR}>Avg HR</Text>
            <Text style={styles.workoutHRValue}>{training.lastWorkout.averageHR}</Text>
          </View>
        </TouchableOpacity>

        {/* Sleep Breakdown */}
        <Text style={styles.sectionTitle}>Sleep Breakdown</Text>
        <View style={styles.sleepCard}>
          <View style={styles.sleepRow}>
            <View style={styles.sleepItem}>
              <View style={[styles.sleepDot, { backgroundColor: '#6366f1' }]} />
              <Text style={styles.sleepLabel}>Deep</Text>
              <Text style={styles.sleepValue}>{sleep.lastNight.deep}h</Text>
            </View>
            <View style={styles.sleepItem}>
              <View style={[styles.sleepDot, { backgroundColor: '#8b5cf6' }]} />
              <Text style={styles.sleepLabel}>REM</Text>
              <Text style={styles.sleepValue}>{sleep.lastNight.rem}h</Text>
            </View>
            <View style={styles.sleepItem}>
              <View style={[styles.sleepDot, { backgroundColor: '#a855f7' }]} />
              <Text style={styles.sleepLabel}>Light</Text>
              <Text style={styles.sleepValue}>{sleep.lastNight.light}h</Text>
            </View>
            <View style={styles.sleepItem}>
              <View style={[styles.sleepDot, { backgroundColor: '#d946ef' }]} />
              <Text style={styles.sleepLabel}>Awake</Text>
              <Text style={styles.sleepValue}>{sleep.lastNight.awake}h</Text>
            </View>
          </View>
          <View style={styles.sleepBar}>
            <View style={[styles.sleepSegment, { flex: parseFloat(sleep.lastNight.deep), backgroundColor: '#6366f1' }]} />
            <View style={[styles.sleepSegment, { flex: parseFloat(sleep.lastNight.rem), backgroundColor: '#8b5cf6' }]} />
            <View style={[styles.sleepSegment, { flex: parseFloat(sleep.lastNight.light), backgroundColor: '#a855f7' }]} />
            <View style={[styles.sleepSegment, { flex: parseFloat(sleep.lastNight.awake), backgroundColor: '#d946ef' }]} />
          </View>
        </View>

        {/* Daily Quote */}
        <Text style={styles.sectionTitle}>Daily Motivation</Text>
        <QuoteCard quote={quote.text} author={quote.author} />

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Morning';
  if (hour < 17) return 'Afternoon';
  return 'Evening';
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: colors.text,
    fontSize: 16,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  greeting: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.round,
    backgroundColor: colors.backgroundCard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recoveryCard: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.medium,
  },
  recoveryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  recoveryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  recoveryStatus: {
    fontSize: 14,
    fontWeight: '500',
  },
  recommendationBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${colors.warning}15`,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  recommendationText: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  statsScroll: {
    marginHorizontal: -spacing.lg,
    marginBottom: spacing.md,
  },
  statsContainer: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  activityCard: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  activityItem: {
    alignItems: 'center',
  },
  activityLabel: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  activityValue: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  workoutCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  workoutIconContainer: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.md,
    backgroundColor: `${colors.primary}20`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  workoutInfo: {
    flex: 1,
  },
  workoutType: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  workoutDetails: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  workoutStats: {
    alignItems: 'center',
  },
  workoutHR: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  workoutHRValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.error,
  },
  sleepCard: {
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  sleepRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: spacing.md,
  },
  sleepItem: {
    alignItems: 'center',
  },
  sleepDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginBottom: 4,
  },
  sleepLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  sleepValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  sleepBar: {
    flexDirection: 'row',
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  sleepSegment: {
    height: '100%',
  },
  bottomPadding: {
    height: 20,
  },
});
