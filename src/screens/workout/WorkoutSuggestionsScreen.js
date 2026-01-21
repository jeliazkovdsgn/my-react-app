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
import * as Haptics from 'expo-haptics';
import { colors, spacing, borderRadius, shadows } from '../../utils/theme';
import { generateMockWearableData, getWorkoutSuggestions } from '../../data/wearableData';
import { Button } from '../../components/Button';
import { RecoveryScore } from '../../components/CircularProgress';

export default function WorkoutSuggestionsScreen({ navigation }) {
  const [wearableData, setWearableData] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [isWorkoutActive, setIsWorkoutActive] = useState(false);
  const [completedExercises, setCompletedExercises] = useState([]);

  useEffect(() => {
    const data = generateMockWearableData();
    setWearableData(data);
    setSuggestions(getWorkoutSuggestions(data));
  }, []);

  const startWorkout = (workout) => {
    setSelectedWorkout(workout);
    setIsWorkoutActive(true);
    setCompletedExercises([]);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const toggleExercise = (index) => {
    if (completedExercises.includes(index)) {
      setCompletedExercises(completedExercises.filter((i) => i !== index));
    } else {
      setCompletedExercises([...completedExercises, index]);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const endWorkout = () => {
    setIsWorkoutActive(false);
    setSelectedWorkout(null);
    setCompletedExercises([]);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const getProgress = () => {
    if (!selectedWorkout) return 0;
    return (completedExercises.length / selectedWorkout.exercises.length) * 100;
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

  const { recovery } = wearableData;

  // Active workout view
  if (isWorkoutActive && selectedWorkout) {
    return (
      <SafeAreaView style={styles.container} edges={['bottom']}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Workout Header */}
          <View style={styles.activeHeader}>
            <View
              style={[styles.workoutBadge, { backgroundColor: selectedWorkout.color }]}
            >
              <Text style={styles.workoutBadgeText}>{selectedWorkout.type}</Text>
            </View>
            <Text style={styles.activeTitle}>{selectedWorkout.name}</Text>
            <Text style={styles.activeDuration}>{selectedWorkout.duration}</Text>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressLabel}>Progress</Text>
              <Text style={styles.progressValue}>
                {completedExercises.length}/{selectedWorkout.exercises.length} exercises
              </Text>
            </View>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${getProgress()}%`, backgroundColor: selectedWorkout.color },
                ]}
              />
            </View>
          </View>

          {/* Exercise List */}
          <View style={styles.exerciseList}>
            {selectedWorkout.exercises.map((exercise, index) => {
              const isCompleted = completedExercises.includes(index);
              return (
                <TouchableOpacity
                  key={index}
                  style={[styles.exerciseCard, isCompleted && styles.exerciseCardCompleted]}
                  onPress={() => toggleExercise(index)}
                  activeOpacity={0.8}
                >
                  <View
                    style={[
                      styles.exerciseCheckbox,
                      isCompleted && { backgroundColor: selectedWorkout.color },
                    ]}
                  >
                    {isCompleted && (
                      <Ionicons name="checkmark" size={16} color={colors.text} />
                    )}
                  </View>
                  <View style={styles.exerciseInfo}>
                    <Text
                      style={[
                        styles.exerciseName,
                        isCompleted && styles.exerciseNameCompleted,
                      ]}
                    >
                      {exercise.name}
                    </Text>
                    <Text style={styles.exerciseDetails}>
                      {exercise.sets && `${exercise.sets} sets × ${exercise.reps} reps`}
                      {exercise.duration && exercise.duration}
                    </Text>
                  </View>
                  <View style={styles.exerciseNumber}>
                    <Text style={styles.exerciseNumberText}>{index + 1}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* End Workout */}
          <View style={styles.actionContainer}>
            {getProgress() === 100 ? (
              <>
                <LinearGradient
                  colors={colors.gradients.success}
                  style={styles.completeCard}
                >
                  <Ionicons name="trophy" size={48} color={colors.text} />
                  <Text style={styles.completeTitle}>Workout Complete!</Text>
                  <Text style={styles.completeText}>
                    Great job finishing your {selectedWorkout.name}
                  </Text>
                </LinearGradient>
                <Button title="Finish Workout" onPress={endWorkout} size="large" />
              </>
            ) : (
              <Button
                title="End Workout Early"
                onPress={endWorkout}
                variant="outline"
                size="large"
              />
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // Workout selection view
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Recovery Status */}
        <LinearGradient
          colors={[recovery.recommendation.color + '30', colors.backgroundCard]}
          style={styles.recoveryCard}
        >
          <View style={styles.recoveryContent}>
            <View style={styles.recoveryInfo}>
              <Text style={styles.recoveryLabel}>Your Recovery Status</Text>
              <Text style={[styles.recoveryLevel, { color: recovery.recommendation.color }]}>
                {recovery.recommendation.level}
              </Text>
              <Text style={styles.recoveryMessage}>{recovery.recommendation.message}</Text>
            </View>
            <RecoveryScore score={recovery.score} size={90} />
          </View>
        </LinearGradient>

        {/* Workout Suggestions */}
        <Text style={styles.sectionTitle}>Recommended Workouts</Text>
        {suggestions.map((workout, index) => (
          <TouchableOpacity
            key={index}
            style={styles.workoutCard}
            onPress={() => startWorkout(workout)}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={[`${workout.color}30`, `${workout.color}10`]}
              style={styles.workoutCardGradient}
            >
              <View style={styles.workoutHeader}>
                <View style={[styles.workoutTypeBadge, { backgroundColor: workout.color }]}>
                  <Text style={styles.workoutTypeBadgeText}>{workout.type}</Text>
                </View>
                <Text style={styles.workoutDuration}>{workout.duration}</Text>
              </View>

              <Text style={styles.workoutName}>{workout.name}</Text>
              <Text style={styles.workoutDescription}>{workout.description}</Text>

              {/* Exercise Preview */}
              <View style={styles.exercisePreview}>
                <Text style={styles.previewTitle}>Includes:</Text>
                {workout.exercises.slice(0, 4).map((exercise, i) => (
                  <View key={i} style={styles.previewItem}>
                    <View style={[styles.previewDot, { backgroundColor: workout.color }]} />
                    <Text style={styles.previewText}>
                      {exercise.name}
                      {exercise.sets && ` - ${exercise.sets}x${exercise.reps}`}
                      {exercise.duration && ` - ${exercise.duration}`}
                    </Text>
                  </View>
                ))}
                {workout.exercises.length > 4 && (
                  <Text style={styles.moreText}>
                    +{workout.exercises.length - 4} more exercises
                  </Text>
                )}
              </View>

              <View style={styles.startContainer}>
                <View style={styles.startButton}>
                  <Text style={[styles.startButtonText, { color: workout.color }]}>
                    Start Workout
                  </Text>
                  <Ionicons name="play-circle" size={24} color={workout.color} />
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}

        {/* Additional Tips */}
        <View style={styles.tipsCard}>
          <Ionicons name="bulb-outline" size={24} color={colors.warning} />
          <View style={styles.tipsContent}>
            <Text style={styles.tipsTitle}>Pro Tip</Text>
            <Text style={styles.tipsText}>
              Listen to your body! If you feel fatigued, it's okay to reduce intensity
              or take extra rest between sets.
            </Text>
          </View>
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
    marginRight: spacing.md,
  },
  recoveryLabel: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  recoveryLevel: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: spacing.xs,
  },
  recoveryMessage: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
  },
  workoutCard: {
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.medium,
  },
  workoutCardGradient: {
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.lg,
  },
  workoutHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  workoutTypeBadge: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: borderRadius.round,
  },
  workoutTypeBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.text,
  },
  workoutDuration: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  workoutName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  workoutDescription: {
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
  previewTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  previewItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  previewDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: spacing.sm,
  },
  previewText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  moreText: {
    fontSize: 12,
    color: colors.textMuted,
    fontStyle: 'italic',
    marginTop: spacing.xs,
  },
  startContainer: {
    alignItems: 'center',
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  startButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  tipsCard: {
    flexDirection: 'row',
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginTop: spacing.md,
    gap: spacing.md,
  },
  tipsContent: {
    flex: 1,
  },
  tipsTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  tipsText: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  // Active workout styles
  activeHeader: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  workoutBadge: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: borderRadius.round,
    marginBottom: spacing.sm,
  },
  workoutBadgeText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  activeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  activeDuration: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  progressContainer: {
    marginBottom: spacing.lg,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  progressLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  progressValue: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '500',
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.backgroundCard,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  exerciseList: {
    marginBottom: spacing.lg,
  },
  exerciseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  exerciseCardCompleted: {
    opacity: 0.7,
  },
  exerciseCheckbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  exerciseNameCompleted: {
    textDecorationLine: 'line-through',
    color: colors.textSecondary,
  },
  exerciseDetails: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  exerciseNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.backgroundLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exerciseNumberText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  actionContainer: {
    marginTop: spacing.md,
  },
  completeCard: {
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  completeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: spacing.md,
  },
  completeText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: spacing.xs,
  },
  bottomPadding: {
    height: 20,
  },
});
