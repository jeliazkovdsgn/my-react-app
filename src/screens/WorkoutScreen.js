import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows } from '../utils/theme';
import { FeatureCard, QuoteCard } from '../components/Card';
import { RecoveryScore } from '../components/CircularProgress';
import { generateMockWearableData, getWorkoutSuggestions } from '../data/wearableData';
import { getRandomQuote } from '../data/quotes';

export default function WorkoutScreen({ navigation }) {
  const [wearableData, setWearableData] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [quote] = useState(getRandomQuote());

  useEffect(() => {
    const data = generateMockWearableData();
    setWearableData(data);
    setSuggestions(getWorkoutSuggestions(data));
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

  const { recovery, training } = wearableData;

  const workoutFeatures = [
    {
      id: 'wearable',
      title: 'Wearable Data',
      description: 'View detailed metrics from your fitness device',
      icon: 'watch-outline',
      color: colors.primary,
      screen: 'WearableData',
    },
    {
      id: 'photo',
      title: 'Training Photos',
      description: 'Upload and analyze your workout form',
      icon: 'camera-outline',
      color: colors.success,
      screen: 'PhotoUpload',
    },
    {
      id: 'suggestions',
      title: 'Workout Suggestions',
      description: 'Personalized recommendations based on your data',
      icon: 'bulb-outline',
      color: colors.warning,
      screen: 'WorkoutSuggestions',
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Workout</Text>
          <Text style={styles.subtitle}>Analyze and optimize your training</Text>
        </View>

        {/* Recovery Status Card */}
        <LinearGradient
          colors={[recovery.recommendation.color + '30', colors.backgroundCard]}
          style={styles.statusCard}
        >
          <View style={styles.statusContent}>
            <View style={styles.statusInfo}>
              <Text style={styles.statusLabel}>Today's Readiness</Text>
              <Text style={[styles.statusLevel, { color: recovery.recommendation.color }]}>
                {recovery.recommendation.level}
              </Text>
              <Text style={styles.statusMessage}>{recovery.recommendation.message}</Text>
            </View>
            <RecoveryScore score={recovery.readiness} size={100} />
          </View>
        </LinearGradient>

        {/* Quick Stats */}
        <View style={styles.quickStats}>
          <View style={styles.quickStat}>
            <View style={[styles.quickStatIcon, { backgroundColor: `${colors.error}20` }]}>
              <Ionicons name="flame" size={20} color={colors.error} />
            </View>
            <Text style={styles.quickStatValue}>{training.trainingLoad}</Text>
            <Text style={styles.quickStatLabel}>Training Load</Text>
          </View>
          <View style={styles.quickStat}>
            <View style={[styles.quickStatIcon, { backgroundColor: `${colors.success}20` }]}>
              <Ionicons name="fitness" size={20} color={colors.success} />
            </View>
            <Text style={styles.quickStatValue}>{training.weeklyWorkouts}</Text>
            <Text style={styles.quickStatLabel}>Workouts</Text>
          </View>
          <View style={styles.quickStat}>
            <View style={[styles.quickStatIcon, { backgroundColor: `${colors.primary}20` }]}>
              <Ionicons name="time" size={20} color={colors.primary} />
            </View>
            <Text style={styles.quickStatValue}>{training.weeklyMinutes}</Text>
            <Text style={styles.quickStatLabel}>Minutes</Text>
          </View>
        </View>

        {/* Workout Features */}
        <Text style={styles.sectionTitle}>Features</Text>
        {workoutFeatures.map((feature) => (
          <FeatureCard
            key={feature.id}
            title={feature.title}
            description={feature.description}
            icon={feature.icon}
            color={feature.color}
            onPress={() => navigation.navigate(feature.screen)}
          />
        ))}

        {/* Today's Suggested Workout */}
        {suggestions.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Suggested for Today</Text>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => navigation.navigate('WorkoutSuggestions')}
            >
              <LinearGradient
                colors={[suggestions[0].color + '40', suggestions[0].color + '20']}
                style={styles.suggestionCard}
              >
                <View style={styles.suggestionHeader}>
                  <View style={[styles.suggestionBadge, { backgroundColor: suggestions[0].color }]}>
                    <Text style={styles.suggestionBadgeText}>{suggestions[0].type}</Text>
                  </View>
                  <Text style={styles.suggestionDuration}>{suggestions[0].duration}</Text>
                </View>
                <Text style={styles.suggestionName}>{suggestions[0].name}</Text>
                <Text style={styles.suggestionDescription}>{suggestions[0].description}</Text>

                <View style={styles.exercisePreview}>
                  {suggestions[0].exercises.slice(0, 3).map((exercise, index) => (
                    <View key={index} style={styles.exerciseItem}>
                      <Ionicons name="checkmark-circle-outline" size={16} color={colors.textSecondary} />
                      <Text style={styles.exerciseText}>
                        {exercise.name}
                        {exercise.sets && ` - ${exercise.sets}x${exercise.reps}`}
                        {exercise.duration && ` - ${exercise.duration}`}
                      </Text>
                    </View>
                  ))}
                  {suggestions[0].exercises.length > 3 && (
                    <Text style={styles.moreExercises}>
                      +{suggestions[0].exercises.length - 3} more exercises
                    </Text>
                  )}
                </View>

                <View style={styles.startWorkoutButton}>
                  <Text style={styles.startWorkoutText}>View Full Workout</Text>
                  <Ionicons name="arrow-forward" size={20} color={colors.text} />
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </>
        )}

        {/* Last Workout Summary */}
        <Text style={styles.sectionTitle}>Last Workout</Text>
        <View style={styles.lastWorkoutCard}>
          <View style={styles.lastWorkoutHeader}>
            <View style={[styles.workoutTypeIcon, { backgroundColor: `${colors.primary}20` }]}>
              <Ionicons name="barbell" size={24} color={colors.primary} />
            </View>
            <View style={styles.lastWorkoutInfo}>
              <Text style={styles.lastWorkoutType}>{training.lastWorkout.type}</Text>
              <Text style={styles.lastWorkoutDate}>
                {new Date(training.lastWorkout.date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'short',
                  day: 'numeric',
                })}
              </Text>
            </View>
          </View>

          <View style={styles.lastWorkoutStats}>
            <View style={styles.workoutStat}>
              <Ionicons name="time-outline" size={18} color={colors.textSecondary} />
              <Text style={styles.workoutStatValue}>{training.lastWorkout.duration} min</Text>
            </View>
            <View style={styles.workoutStat}>
              <Ionicons name="flame-outline" size={18} color={colors.textSecondary} />
              <Text style={styles.workoutStatValue}>{training.lastWorkout.caloriesBurned} cal</Text>
            </View>
            <View style={styles.workoutStat}>
              <Ionicons name="heart-outline" size={18} color={colors.textSecondary} />
              <Text style={styles.workoutStatValue}>{training.lastWorkout.averageHR} bpm</Text>
            </View>
          </View>
        </View>

        {/* Motivation Quote */}
        <Text style={styles.sectionTitle}>Stay Motivated</Text>
        <QuoteCard quote={quote.text} author={quote.author} />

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
  header: {
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  statusCard: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statusContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  statusLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  statusLevel: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: spacing.xs,
  },
  statusMessage: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  quickStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  quickStat: {
    flex: 1,
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
  },
  quickStatIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  quickStatValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  quickStatLabel: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  suggestionCard: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  suggestionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  suggestionBadge: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: borderRadius.round,
  },
  suggestionBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.text,
  },
  suggestionDuration: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  suggestionName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  suggestionDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.md,
    lineHeight: 20,
  },
  exercisePreview: {
    backgroundColor: colors.backgroundLight,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  exerciseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
    gap: spacing.sm,
  },
  exerciseText: {
    fontSize: 13,
    color: colors.text,
  },
  moreExercises: {
    fontSize: 12,
    color: colors.textSecondary,
    fontStyle: 'italic',
    marginTop: spacing.xs,
  },
  startWorkoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  startWorkoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  lastWorkoutCard: {
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  lastWorkoutHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  workoutTypeIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  lastWorkoutInfo: {
    flex: 1,
  },
  lastWorkoutType: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  lastWorkoutDate: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  lastWorkoutStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  workoutStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  workoutStatValue: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '500',
  },
  bottomPadding: {
    height: 20,
  },
});
