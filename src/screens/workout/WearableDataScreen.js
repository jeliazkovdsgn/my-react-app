import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows } from '../../utils/theme';
import { generateMockWearableData } from '../../data/wearableData';
import { CircularProgress, RecoveryScore } from '../../components/CircularProgress';

const { width } = Dimensions.get('window');

export default function WearableDataScreen({ navigation }) {
  const [wearableData, setWearableData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState('heartRate');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setWearableData(generateMockWearableData());
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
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

  const { heartRate, hrv, sleep, activity, recovery, bodyMetrics, training } = wearableData;

  const metrics = [
    { id: 'heartRate', label: 'Heart Rate', icon: 'heart', color: colors.error },
    { id: 'hrv', label: 'HRV', icon: 'pulse', color: colors.primary },
    { id: 'activity', label: 'Activity', icon: 'footsteps', color: colors.success },
    { id: 'body', label: 'Body', icon: 'body', color: colors.warning },
  ];

  const renderMetricContent = () => {
    switch (selectedMetric) {
      case 'heartRate':
        return (
          <>
            {/* Current Heart Rate */}
            <View style={styles.currentMetricCard}>
              <View style={styles.currentMetricHeader}>
                <View style={[styles.metricIconLarge, { backgroundColor: `${colors.error}20` }]}>
                  <Ionicons name="heart" size={32} color={colors.error} />
                </View>
                <View style={styles.currentMetricInfo}>
                  <Text style={styles.currentMetricLabel}>Current Heart Rate</Text>
                  <Text style={styles.currentMetricValue}>
                    {heartRate.current} <Text style={styles.currentMetricUnit}>bpm</Text>
                  </Text>
                </View>
              </View>
            </View>

            {/* Heart Rate Stats */}
            <View style={styles.statsGrid}>
              <View style={styles.statBox}>
                <Text style={styles.statBoxLabel}>Resting</Text>
                <Text style={styles.statBoxValue}>{heartRate.resting}</Text>
                <Text style={styles.statBoxUnit}>bpm</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statBoxLabel}>Average</Text>
                <Text style={styles.statBoxValue}>{heartRate.average}</Text>
                <Text style={styles.statBoxUnit}>bpm</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statBoxLabel}>Max</Text>
                <Text style={styles.statBoxValue}>{heartRate.max}</Text>
                <Text style={styles.statBoxUnit}>bpm</Text>
              </View>
            </View>

            {/* Weekly Trend */}
            <View style={styles.chartCard}>
              <Text style={styles.chartTitle}>7-Day Trend</Text>
              <View style={styles.chartContainer}>
                {heartRate.history.map((day, index) => {
                  const maxValue = 200;
                  const heightPercent = (day.resting / maxValue) * 100;
                  return (
                    <View key={index} style={styles.chartBarContainer}>
                      <View style={styles.chartBarWrapper}>
                        <View
                          style={[
                            styles.chartBar,
                            { height: `${heightPercent}%`, backgroundColor: colors.error },
                          ]}
                        />
                      </View>
                      <Text style={styles.chartBarLabel}>{day.date}</Text>
                    </View>
                  );
                })}
              </View>
            </View>
          </>
        );

      case 'hrv':
        return (
          <>
            <View style={styles.currentMetricCard}>
              <View style={styles.currentMetricHeader}>
                <View style={[styles.metricIconLarge, { backgroundColor: `${colors.primary}20` }]}>
                  <Ionicons name="pulse" size={32} color={colors.primary} />
                </View>
                <View style={styles.currentMetricInfo}>
                  <Text style={styles.currentMetricLabel}>Heart Rate Variability</Text>
                  <Text style={styles.currentMetricValue}>
                    {hrv.current} <Text style={styles.currentMetricUnit}>ms</Text>
                  </Text>
                </View>
              </View>
              <View style={styles.trendIndicator}>
                <Ionicons
                  name={hrv.trend === 'up' ? 'trending-up' : 'trending-down'}
                  size={20}
                  color={hrv.trend === 'up' ? colors.success : colors.error}
                />
                <Text
                  style={[
                    styles.trendText,
                    { color: hrv.trend === 'up' ? colors.success : colors.error },
                  ]}
                >
                  {hrv.trend === 'up' ? 'Improving' : 'Declining'}
                </Text>
              </View>
            </View>

            <View style={styles.infoCard}>
              <Ionicons name="information-circle-outline" size={20} color={colors.info} />
              <Text style={styles.infoText}>
                Higher HRV generally indicates better recovery and cardiovascular fitness.
                A score above 50ms is considered good.
              </Text>
            </View>

            <View style={styles.chartCard}>
              <Text style={styles.chartTitle}>7-Day HRV Trend</Text>
              <View style={styles.chartContainer}>
                {hrv.history.map((day, index) => {
                  const maxValue = 100;
                  const heightPercent = (day.value / maxValue) * 100;
                  return (
                    <View key={index} style={styles.chartBarContainer}>
                      <View style={styles.chartBarWrapper}>
                        <View
                          style={[
                            styles.chartBar,
                            { height: `${heightPercent}%`, backgroundColor: colors.primary },
                          ]}
                        />
                      </View>
                      <Text style={styles.chartBarLabel}>{day.date}</Text>
                    </View>
                  );
                })}
              </View>
            </View>
          </>
        );

      case 'activity':
        return (
          <>
            <View style={styles.activityGrid}>
              <View style={styles.activityCard}>
                <CircularProgress
                  size={80}
                  strokeWidth={8}
                  progress={(activity.steps / activity.stepsGoal) * 100}
                  color={colors.success}
                />
                <Text style={styles.activityValue}>{activity.steps.toLocaleString()}</Text>
                <Text style={styles.activityLabel}>Steps</Text>
                <Text style={styles.activityGoal}>Goal: {activity.stepsGoal.toLocaleString()}</Text>
              </View>
              <View style={styles.activityCard}>
                <CircularProgress
                  size={80}
                  strokeWidth={8}
                  progress={(activity.calories / activity.caloriesGoal) * 100}
                  color={colors.warning}
                />
                <Text style={styles.activityValue}>{activity.calories}</Text>
                <Text style={styles.activityLabel}>Calories</Text>
                <Text style={styles.activityGoal}>Goal: {activity.caloriesGoal}</Text>
              </View>
              <View style={styles.activityCard}>
                <CircularProgress
                  size={80}
                  strokeWidth={8}
                  progress={(activity.activeMinutes / activity.activeMinutesGoal) * 100}
                  color={colors.primary}
                />
                <Text style={styles.activityValue}>{activity.activeMinutes}</Text>
                <Text style={styles.activityLabel}>Active Min</Text>
                <Text style={styles.activityGoal}>Goal: {activity.activeMinutesGoal}</Text>
              </View>
            </View>

            <View style={styles.additionalStats}>
              <View style={styles.additionalStatItem}>
                <Ionicons name="navigate-outline" size={24} color={colors.info} />
                <View style={styles.additionalStatInfo}>
                  <Text style={styles.additionalStatLabel}>Distance</Text>
                  <Text style={styles.additionalStatValue}>{activity.distance} km</Text>
                </View>
              </View>
              <View style={styles.additionalStatItem}>
                <Ionicons name="layers-outline" size={24} color={colors.meditation} />
                <View style={styles.additionalStatInfo}>
                  <Text style={styles.additionalStatLabel}>Floors Climbed</Text>
                  <Text style={styles.additionalStatValue}>{activity.floors}</Text>
                </View>
              </View>
            </View>
          </>
        );

      case 'body':
        return (
          <>
            <View style={styles.bodyMetricsGrid}>
              <View style={styles.bodyMetricCard}>
                <Ionicons name="scale-outline" size={28} color={colors.primary} />
                <Text style={styles.bodyMetricValue}>{bodyMetrics.weight}</Text>
                <Text style={styles.bodyMetricLabel}>Weight (kg)</Text>
              </View>
              <View style={styles.bodyMetricCard}>
                <Ionicons name="water-outline" size={28} color={colors.info} />
                <Text style={styles.bodyMetricValue}>{bodyMetrics.hydration}%</Text>
                <Text style={styles.bodyMetricLabel}>Hydration</Text>
              </View>
              <View style={styles.bodyMetricCard}>
                <Ionicons name="fitness-outline" size={28} color={colors.warning} />
                <Text style={styles.bodyMetricValue}>{bodyMetrics.bodyFat}%</Text>
                <Text style={styles.bodyMetricLabel}>Body Fat</Text>
              </View>
              <View style={styles.bodyMetricCard}>
                <Ionicons name="barbell-outline" size={28} color={colors.success} />
                <Text style={styles.bodyMetricValue}>{bodyMetrics.muscleMass}</Text>
                <Text style={styles.bodyMetricLabel}>Muscle (kg)</Text>
              </View>
            </View>

            <View style={styles.trainingLoadCard}>
              <Text style={styles.trainingLoadTitle}>Training Load</Text>
              <View style={styles.trainingLoadContent}>
                <RecoveryScore score={training.trainingLoad} size={100} />
                <View style={styles.trainingLoadInfo}>
                  <View style={styles.trainingLoadStat}>
                    <Text style={styles.trainingLoadStatLabel}>Weekly Workouts</Text>
                    <Text style={styles.trainingLoadStatValue}>{training.weeklyWorkouts}</Text>
                  </View>
                  <View style={styles.trainingLoadStat}>
                    <Text style={styles.trainingLoadStatLabel}>Weekly Minutes</Text>
                    <Text style={styles.trainingLoadStatValue}>{training.weeklyMinutes}</Text>
                  </View>
                </View>
              </View>
            </View>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
        }
      >
        {/* Connected Device */}
        <View style={styles.deviceCard}>
          <View style={[styles.deviceIcon, { backgroundColor: `${colors.success}20` }]}>
            <Ionicons name="watch" size={28} color={colors.success} />
          </View>
          <View style={styles.deviceInfo}>
            <Text style={styles.deviceName}>Apple Watch Series 9</Text>
            <View style={styles.deviceStatus}>
              <View style={styles.statusDot} />
              <Text style={styles.deviceStatusText}>Connected • Synced just now</Text>
            </View>
          </View>
          <Ionicons name="sync" size={24} color={colors.textSecondary} />
        </View>

        {/* Recovery Overview */}
        <LinearGradient
          colors={[recovery.recommendation.color + '30', colors.backgroundCard]}
          style={styles.recoveryCard}
        >
          <View style={styles.recoveryContent}>
            <View style={styles.recoveryInfo}>
              <Text style={styles.recoveryLabel}>Recovery Score</Text>
              <Text style={[styles.recoveryLevel, { color: recovery.recommendation.color }]}>
                {recovery.recommendation.level}
              </Text>
              <Text style={styles.recoveryStrain}>Strain: {recovery.strain}/21</Text>
            </View>
            <RecoveryScore score={recovery.score} size={100} />
          </View>
        </LinearGradient>

        {/* Metric Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.metricsScroll}
          contentContainerStyle={styles.metricsContainer}
        >
          {metrics.map((metric) => (
            <TouchableOpacity
              key={metric.id}
              style={[
                styles.metricTab,
                selectedMetric === metric.id && { backgroundColor: metric.color },
              ]}
              onPress={() => setSelectedMetric(metric.id)}
            >
              <Ionicons
                name={metric.icon}
                size={18}
                color={selectedMetric === metric.id ? colors.text : colors.textSecondary}
              />
              <Text
                style={[
                  styles.metricTabLabel,
                  selectedMetric === metric.id && styles.metricTabLabelActive,
                ]}
              >
                {metric.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Metric Content */}
        {renderMetricContent()}

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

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
  deviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  deviceIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  deviceInfo: {
    flex: 1,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  deviceStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.success,
    marginRight: spacing.xs,
  },
  deviceStatusText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  recoveryCard: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  recoveryContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  recoveryInfo: {
    flex: 1,
  },
  recoveryLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  recoveryLevel: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: spacing.xs,
  },
  recoveryStrain: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  metricsScroll: {
    marginHorizontal: -spacing.lg,
    marginBottom: spacing.lg,
  },
  metricsContainer: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  metricTab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.round,
    backgroundColor: colors.backgroundCard,
    gap: spacing.xs,
  },
  metricTabLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  metricTabLabelActive: {
    color: colors.text,
  },
  currentMetricCard: {
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  currentMetricHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metricIconLarge: {
    width: 64,
    height: 64,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  currentMetricInfo: {
    flex: 1,
  },
  currentMetricLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  currentMetricValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.text,
  },
  currentMetricUnit: {
    fontSize: 18,
    fontWeight: 'normal',
    color: colors.textSecondary,
  },
  trendIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    gap: spacing.xs,
  },
  trendText: {
    fontSize: 14,
    fontWeight: '500',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  statBox: {
    flex: 1,
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
  },
  statBoxLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  statBoxValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  statBoxUnit: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  chartCard: {
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 120,
  },
  chartBarContainer: {
    flex: 1,
    alignItems: 'center',
  },
  chartBarWrapper: {
    flex: 1,
    width: 20,
    justifyContent: 'flex-end',
  },
  chartBar: {
    width: '100%',
    borderRadius: 4,
  },
  chartBarLabel: {
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: `${colors.info}15`,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  activityGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  activityCard: {
    flex: 1,
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    alignItems: 'center',
  },
  activityValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: spacing.sm,
  },
  activityLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  activityGoal: {
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 2,
  },
  additionalStats: {
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
  },
  additionalStatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  additionalStatInfo: {
    marginLeft: spacing.md,
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  additionalStatLabel: {
    fontSize: 14,
    color: colors.text,
  },
  additionalStatValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  bodyMetricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  bodyMetricCard: {
    width: (width - spacing.lg * 2 - spacing.sm) / 2,
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
  },
  bodyMetricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: spacing.sm,
  },
  bodyMetricLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  trainingLoadCard: {
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
  },
  trainingLoadTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
  },
  trainingLoadContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trainingLoadInfo: {
    flex: 1,
    marginLeft: spacing.lg,
  },
  trainingLoadStat: {
    marginBottom: spacing.md,
  },
  trainingLoadStatLabel: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  trainingLoadStatValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  bottomPadding: {
    height: 20,
  },
});
