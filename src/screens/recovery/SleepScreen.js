import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows } from '../../utils/theme';
import { generateMockWearableData } from '../../data/wearableData';
import { CircularProgress } from '../../components/CircularProgress';

const { width } = Dimensions.get('window');

export default function SleepScreen({ navigation }) {
  const [wearableData, setWearableData] = useState(null);
  const [selectedDay, setSelectedDay] = useState(6); // Today

  useEffect(() => {
    setWearableData(generateMockWearableData());
  }, []);

  if (!wearableData) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const { sleep } = wearableData;

  const sleepTips = [
    {
      id: 1,
      title: 'Maintain a Schedule',
      description: 'Go to bed and wake up at the same time every day',
      icon: 'time-outline',
    },
    {
      id: 2,
      title: 'Limit Screen Time',
      description: 'Avoid screens 1 hour before bedtime',
      icon: 'phone-portrait-outline',
    },
    {
      id: 3,
      title: 'Cool Environment',
      description: 'Keep your bedroom between 60-67°F (15-19°C)',
      icon: 'thermometer-outline',
    },
    {
      id: 4,
      title: 'Avoid Caffeine',
      description: 'No caffeine at least 6 hours before bed',
      icon: 'cafe-outline',
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Last Night Summary */}
        <LinearGradient
          colors={colors.gradients.sleep}
          style={styles.summaryCard}
        >
          <View style={styles.summaryHeader}>
            <View>
              <Text style={styles.summaryTitle}>Last Night</Text>
              <Text style={styles.summarySubtitle}>Sleep Summary</Text>
            </View>
            <CircularProgress
              size={100}
              strokeWidth={10}
              progress={sleep.lastNight.quality}
              color="#fff"
              backgroundColor="rgba(255,255,255,0.2)"
            >
              <Text style={styles.qualityValue}>{sleep.lastNight.quality}%</Text>
            </CircularProgress>
          </View>

          <View style={styles.summaryStats}>
            <View style={styles.summaryStat}>
              <Ionicons name="moon-outline" size={20} color="rgba(255,255,255,0.8)" />
              <Text style={styles.summaryStatValue}>{sleep.lastNight.duration}h</Text>
              <Text style={styles.summaryStatLabel}>Total Sleep</Text>
            </View>
            <View style={styles.summaryStat}>
              <Ionicons name="bed-outline" size={20} color="rgba(255,255,255,0.8)" />
              <Text style={styles.summaryStatValue}>{sleep.lastNight.deep}h</Text>
              <Text style={styles.summaryStatLabel}>Deep Sleep</Text>
            </View>
            <View style={styles.summaryStat}>
              <Ionicons name="eye-outline" size={20} color="rgba(255,255,255,0.8)" />
              <Text style={styles.summaryStatValue}>{sleep.lastNight.rem}h</Text>
              <Text style={styles.summaryStatLabel}>REM Sleep</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Sleep Stages Breakdown */}
        <Text style={styles.sectionTitle}>Sleep Stages</Text>
        <View style={styles.stagesCard}>
          <View style={styles.stagesBar}>
            <View
              style={[styles.stageSegment, { flex: parseFloat(sleep.lastNight.deep), backgroundColor: '#6366f1' }]}
            />
            <View
              style={[styles.stageSegment, { flex: parseFloat(sleep.lastNight.rem), backgroundColor: '#8b5cf6' }]}
            />
            <View
              style={[styles.stageSegment, { flex: parseFloat(sleep.lastNight.light), backgroundColor: '#a855f7' }]}
            />
            <View
              style={[styles.stageSegment, { flex: parseFloat(sleep.lastNight.awake), backgroundColor: '#d946ef' }]}
            />
          </View>

          <View style={styles.stagesLegend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#6366f1' }]} />
              <Text style={styles.legendLabel}>Deep</Text>
              <Text style={styles.legendValue}>{sleep.lastNight.deep}h</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#8b5cf6' }]} />
              <Text style={styles.legendLabel}>REM</Text>
              <Text style={styles.legendValue}>{sleep.lastNight.rem}h</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#a855f7' }]} />
              <Text style={styles.legendLabel}>Light</Text>
              <Text style={styles.legendValue}>{sleep.lastNight.light}h</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#d946ef' }]} />
              <Text style={styles.legendLabel}>Awake</Text>
              <Text style={styles.legendValue}>{sleep.lastNight.awake}h</Text>
            </View>
          </View>
        </View>

        {/* Weekly Sleep History */}
        <Text style={styles.sectionTitle}>This Week</Text>
        <View style={styles.weekCard}>
          <View style={styles.weekChart}>
            {sleep.history.map((day, index) => {
              const hours = parseFloat(day.hours);
              const maxHours = 10;
              const height = (hours / maxHours) * 120;

              return (
                <TouchableOpacity
                  key={index}
                  style={styles.weekDay}
                  onPress={() => setSelectedDay(index)}
                >
                  <View style={styles.barContainer}>
                    <View
                      style={[
                        styles.bar,
                        {
                          height,
                          backgroundColor: index === selectedDay ? colors.primary : colors.backgroundCard,
                        },
                      ]}
                    />
                  </View>
                  <Text
                    style={[
                      styles.dayLabel,
                      index === selectedDay && styles.dayLabelActive,
                    ]}
                  >
                    {day.date}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.selectedDayInfo}>
            <Text style={styles.selectedDayTitle}>
              {sleep.history[selectedDay].date}
            </Text>
            <View style={styles.selectedDayStats}>
              <View style={styles.selectedStat}>
                <Text style={styles.selectedStatValue}>{sleep.history[selectedDay].hours}h</Text>
                <Text style={styles.selectedStatLabel}>Sleep</Text>
              </View>
              <View style={styles.selectedStat}>
                <Text style={styles.selectedStatValue}>{sleep.history[selectedDay].quality}%</Text>
                <Text style={styles.selectedStatLabel}>Quality</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Average Stats */}
        <Text style={styles.sectionTitle}>Weekly Average</Text>
        <View style={styles.averageCard}>
          <View style={styles.averageItem}>
            <Ionicons name="time-outline" size={24} color={colors.primary} />
            <Text style={styles.averageValue}>{sleep.weekAverage}h</Text>
            <Text style={styles.averageLabel}>Avg Sleep</Text>
          </View>
          <View style={styles.averageDivider} />
          <View style={styles.averageItem}>
            <Ionicons name="trending-up-outline" size={24} color={colors.success} />
            <Text style={styles.averageValue}>
              {parseFloat(sleep.weekAverage) >= 7 ? '+' : '-'}
              {Math.abs(parseFloat(sleep.weekAverage) - 7).toFixed(1)}h
            </Text>
            <Text style={styles.averageLabel}>vs 7h Goal</Text>
          </View>
          <View style={styles.averageDivider} />
          <View style={styles.averageItem}>
            <Ionicons name="star-outline" size={24} color={colors.warning} />
            <Text style={styles.averageValue}>
              {Math.round(sleep.history.reduce((acc, day) => acc + day.quality, 0) / 7)}%
            </Text>
            <Text style={styles.averageLabel}>Avg Quality</Text>
          </View>
        </View>

        {/* Sleep Tips */}
        <Text style={styles.sectionTitle}>Sleep Tips</Text>
        {sleepTips.map((tip) => (
          <View key={tip.id} style={styles.tipCard}>
            <View style={styles.tipIcon}>
              <Ionicons name={tip.icon} size={24} color={colors.sleep} />
            </View>
            <View style={styles.tipContent}>
              <Text style={styles.tipTitle}>{tip.title}</Text>
              <Text style={styles.tipDescription}>{tip.description}</Text>
            </View>
          </View>
        ))}

        {/* Bedtime Reminder */}
        <View style={styles.reminderCard}>
          <View style={styles.reminderHeader}>
            <Ionicons name="alarm-outline" size={28} color={colors.primary} />
            <View style={styles.reminderInfo}>
              <Text style={styles.reminderTitle}>Bedtime Reminder</Text>
              <Text style={styles.reminderTime}>10:30 PM</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.reminderToggle}>
            <View style={[styles.toggle, styles.toggleActive]}>
              <View style={[styles.toggleKnob, styles.toggleKnobActive]} />
            </View>
          </TouchableOpacity>
        </View>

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
  summaryCard: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  summaryTitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
  },
  summarySubtitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  qualityValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  summaryStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryStat: {
    alignItems: 'center',
  },
  summaryStatValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: spacing.xs,
  },
  summaryStatLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  stagesCard: {
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  stagesBar: {
    flexDirection: 'row',
    height: 12,
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: spacing.lg,
  },
  stageSegment: {
    height: '100%',
  },
  stagesLegend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  legendItem: {
    alignItems: 'center',
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginBottom: 4,
  },
  legendLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  legendValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginTop: 2,
  },
  weekCard: {
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  weekChart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 150,
    marginBottom: spacing.md,
  },
  weekDay: {
    flex: 1,
    alignItems: 'center',
  },
  barContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    width: 24,
  },
  bar: {
    width: '100%',
    borderRadius: 4,
  },
  dayLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  dayLabelActive: {
    color: colors.primary,
    fontWeight: '600',
  },
  selectedDayInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  selectedDayTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  selectedDayStats: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  selectedStat: {
    alignItems: 'center',
  },
  selectedStatValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  selectedStatLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  averageCard: {
    flexDirection: 'row',
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  averageItem: {
    flex: 1,
    alignItems: 'center',
  },
  averageDivider: {
    width: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },
  averageValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: spacing.sm,
  },
  averageLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  tipCard: {
    flexDirection: 'row',
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  tipIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    backgroundColor: `${colors.sleep}20`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  tipContent: {
    flex: 1,
    justifyContent: 'center',
  },
  tipTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  tipDescription: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  reminderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginTop: spacing.md,
  },
  reminderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reminderInfo: {
    marginLeft: spacing.md,
  },
  reminderTitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  reminderTime: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  reminderToggle: {},
  toggle: {
    width: 50,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.border,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleActive: {
    backgroundColor: colors.primary,
  },
  toggleKnob: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.text,
  },
  toggleKnobActive: {
    alignSelf: 'flex-end',
  },
  bottomPadding: {
    height: 20,
  },
});
