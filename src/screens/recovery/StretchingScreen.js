import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { colors, spacing, borderRadius, shadows } from '../../utils/theme';
import { stretchingRoutines } from '../../data/exercises';
import { Button } from '../../components/Button';
import { CircularProgress } from '../../components/CircularProgress';

export default function StretchingScreen({ navigation }) {
  const [selectedRoutine, setSelectedRoutine] = useState(null);
  const [isActive, setIsActive] = useState(false);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let interval;
    if (isActive && !isPaused && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            moveToNextExercise();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, isPaused, timeRemaining]);

  const startRoutine = (routine) => {
    setSelectedRoutine(routine);
    setCurrentExerciseIndex(0);
    setTimeRemaining(routine.exercises[0].duration);
    setIsActive(true);
    setIsPaused(false);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const moveToNextExercise = () => {
    if (!selectedRoutine) return;

    const nextIndex = currentExerciseIndex + 1;
    if (nextIndex >= selectedRoutine.exercises.length) {
      // Routine complete
      setIsActive(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      setCurrentExerciseIndex(nextIndex);
      setTimeRemaining(selectedRoutine.exercises[nextIndex].duration);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const skipExercise = () => {
    moveToNextExercise();
  };

  const previousExercise = () => {
    if (currentExerciseIndex > 0) {
      const prevIndex = currentExerciseIndex - 1;
      setCurrentExerciseIndex(prevIndex);
      setTimeRemaining(selectedRoutine.exercises[prevIndex].duration);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const resetRoutine = () => {
    setSelectedRoutine(null);
    setIsActive(false);
    setCurrentExerciseIndex(0);
    setTimeRemaining(0);
    setIsPaused(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getCurrentProgress = () => {
    if (!selectedRoutine) return 0;
    return ((currentExerciseIndex / selectedRoutine.exercises.length) * 100);
  };

  const getExerciseProgress = () => {
    if (!selectedRoutine || !isActive) return 0;
    const currentExercise = selectedRoutine.exercises[currentExerciseIndex];
    return ((currentExercise.duration - timeRemaining) / currentExercise.duration) * 100;
  };

  // Routine is active
  if (selectedRoutine && isActive) {
    const currentExercise = selectedRoutine.exercises[currentExerciseIndex];

    return (
      <SafeAreaView style={styles.container} edges={['bottom']}>
        <View style={styles.activeContainer}>
          {/* Progress Header */}
          <View style={styles.activeHeader}>
            <Text style={styles.routineName}>{selectedRoutine.name}</Text>
            <Text style={styles.exerciseCount}>
              Exercise {currentExerciseIndex + 1} of {selectedRoutine.exercises.length}
            </Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${getCurrentProgress()}%` }]} />
            </View>
          </View>

          {/* Current Exercise */}
          <View style={styles.currentExerciseContainer}>
            <CircularProgress
              size={200}
              strokeWidth={12}
              progress={getExerciseProgress()}
              color={colors.stretching}
            >
              <Text style={styles.timerText}>{formatTime(timeRemaining)}</Text>
            </CircularProgress>

            <Text style={styles.exerciseName}>{currentExercise.name}</Text>
            <View style={styles.exerciseDetails}>
              <View style={styles.detailBadge}>
                <Ionicons name="body-outline" size={14} color={colors.textSecondary} />
                <Text style={styles.detailText}>{currentExercise.muscle}</Text>
              </View>
              <View style={styles.detailBadge}>
                <Ionicons name="repeat-outline" size={14} color={colors.textSecondary} />
                <Text style={styles.detailText}>{currentExercise.reps}</Text>
              </View>
            </View>
          </View>

          {/* Controls */}
          <View style={styles.controlsContainer}>
            <TouchableOpacity
              style={styles.controlButton}
              onPress={previousExercise}
              disabled={currentExerciseIndex === 0}
            >
              <Ionicons
                name="play-skip-back"
                size={28}
                color={currentExerciseIndex === 0 ? colors.textMuted : colors.text}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.playButton, { backgroundColor: colors.stretching }]}
              onPress={() => setIsPaused(!isPaused)}
            >
              <Ionicons
                name={isPaused ? 'play' : 'pause'}
                size={36}
                color={colors.text}
              />
            </TouchableOpacity>

            <TouchableOpacity style={styles.controlButton} onPress={skipExercise}>
              <Ionicons name="play-skip-forward" size={28} color={colors.text} />
            </TouchableOpacity>
          </View>

          {/* Next Exercise Preview */}
          {currentExerciseIndex < selectedRoutine.exercises.length - 1 && (
            <View style={styles.nextExercisePreview}>
              <Text style={styles.nextLabel}>Coming up next</Text>
              <Text style={styles.nextExerciseName}>
                {selectedRoutine.exercises[currentExerciseIndex + 1].name}
              </Text>
            </View>
          )}

          <Button
            title="End Routine"
            onPress={resetRoutine}
            variant="outline"
            style={styles.endButton}
          />
        </View>
      </SafeAreaView>
    );
  }

  // Routine complete
  if (selectedRoutine && !isActive && currentExerciseIndex >= selectedRoutine.exercises.length - 1) {
    return (
      <SafeAreaView style={styles.container} edges={['bottom']}>
        <View style={styles.completeContainer}>
          <LinearGradient
            colors={colors.gradients.success}
            style={styles.completeIcon}
          >
            <Ionicons name="checkmark" size={64} color={colors.text} />
          </LinearGradient>
          <Text style={styles.completeTitle}>Great Job!</Text>
          <Text style={styles.completeText}>
            You completed the {selectedRoutine.name} routine
          </Text>
          <View style={styles.completeStats}>
            <View style={styles.completeStat}>
              <Text style={styles.completeStatValue}>{selectedRoutine.exercises.length}</Text>
              <Text style={styles.completeStatLabel}>Exercises</Text>
            </View>
            <View style={styles.completeStat}>
              <Text style={styles.completeStatValue}>{selectedRoutine.duration}</Text>
              <Text style={styles.completeStatLabel}>Duration</Text>
            </View>
          </View>
          <Button title="Do Another Routine" onPress={resetRoutine} size="large" />
        </View>
      </SafeAreaView>
    );
  }

  // Routine selection
  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.headerTitle}>Stretching Routines</Text>
        <Text style={styles.headerSubtitle}>Choose a routine to improve flexibility and recovery</Text>

        {stretchingRoutines.map((routine) => (
          <TouchableOpacity
            key={routine.id}
            style={styles.routineCard}
            activeOpacity={0.8}
            onPress={() => startRoutine(routine)}
          >
            <LinearGradient
              colors={[`${colors.stretching}30`, `${colors.stretching}10`]}
              style={styles.routineGradient}
            >
              <View style={styles.routineHeader}>
                <View style={[styles.routineIcon, { backgroundColor: `${colors.stretching}40` }]}>
                  <Ionicons name={routine.icon} size={28} color={colors.stretching} />
                </View>
                <View style={styles.routineInfo}>
                  <Text style={styles.routineTitle}>{routine.name}</Text>
                  <Text style={styles.routineDescription}>{routine.description}</Text>
                </View>
              </View>

              <View style={styles.routineMeta}>
                <View style={styles.metaItem}>
                  <Ionicons name="time-outline" size={16} color={colors.textSecondary} />
                  <Text style={styles.metaText}>{routine.duration}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Ionicons name="list-outline" size={16} color={colors.textSecondary} />
                  <Text style={styles.metaText}>{routine.exercises.length} exercises</Text>
                </View>
                <View style={[styles.difficultyBadge, getDifficultyStyle(routine.difficulty)]}>
                  <Text style={styles.difficultyText}>{routine.difficulty}</Text>
                </View>
              </View>

              {/* Exercise Preview */}
              <View style={styles.exercisePreview}>
                {routine.exercises.slice(0, 3).map((exercise, index) => (
                  <View key={index} style={styles.previewItem}>
                    <View style={styles.previewDot} />
                    <Text style={styles.previewText}>{exercise.name}</Text>
                  </View>
                ))}
                {routine.exercises.length > 3 && (
                  <Text style={styles.moreText}>+{routine.exercises.length - 3} more</Text>
                )}
              </View>

              <View style={styles.startButton}>
                <Text style={styles.startButtonText}>Start Routine</Text>
                <Ionicons name="play-circle" size={24} color={colors.stretching} />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

const getDifficultyStyle = (difficulty) => {
  switch (difficulty) {
    case 'Beginner':
      return { backgroundColor: `${colors.success}30` };
    case 'Intermediate':
      return { backgroundColor: `${colors.warning}30` };
    case 'Advanced':
      return { backgroundColor: `${colors.error}30` };
    default:
      return { backgroundColor: `${colors.primary}30` };
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  routineCard: {
    marginBottom: spacing.md,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.medium,
  },
  routineGradient: {
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.lg,
  },
  routineHeader: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  routineIcon: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  routineInfo: {
    flex: 1,
  },
  routineTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  routineDescription: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  routineMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  difficultyBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: borderRadius.sm,
  },
  difficultyText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.text,
  },
  exercisePreview: {
    backgroundColor: colors.backgroundLight,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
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
    backgroundColor: colors.stretching,
    marginRight: spacing.sm,
  },
  previewText: {
    fontSize: 13,
    color: colors.text,
  },
  moreText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    fontStyle: 'italic',
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  startButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.stretching,
  },
  // Active routine styles
  activeContainer: {
    flex: 1,
    padding: spacing.lg,
    alignItems: 'center',
  },
  activeHeader: {
    width: '100%',
    marginBottom: spacing.xl,
  },
  routineName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
  },
  exerciseCount: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
  progressBar: {
    height: 6,
    backgroundColor: colors.backgroundCard,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.stretching,
    borderRadius: 3,
  },
  currentExerciseContainer: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  timerText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.text,
  },
  exerciseName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: spacing.lg,
    textAlign: 'center',
  },
  exerciseDetails: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  detailBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.backgroundCard,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: borderRadius.round,
  },
  detailText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  controlsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xl,
    marginBottom: spacing.xl,
  },
  controlButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.backgroundCard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextExercisePreview: {
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    width: '100%',
    marginBottom: spacing.lg,
  },
  nextLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  nextExerciseName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  endButton: {
    width: '100%',
  },
  // Complete styles
  completeContainer: {
    flex: 1,
    padding: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  completeIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  completeTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  completeText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  completeStats: {
    flexDirection: 'row',
    gap: spacing.xl,
    marginBottom: spacing.xl,
  },
  completeStat: {
    alignItems: 'center',
  },
  completeStatValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.stretching,
  },
  completeStatLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  bottomPadding: {
    height: 20,
  },
});
