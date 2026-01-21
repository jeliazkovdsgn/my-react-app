import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  ScrollView,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { colors, spacing, borderRadius } from '../../utils/theme';
import { breathingExercises } from '../../data/exercises';
import { Button } from '../../components/Button';

const { width } = Dimensions.get('window');

export default function BreathWorkScreen({ navigation }) {
  const [selectedExercise, setSelectedExercise] = useState(breathingExercises[0]);
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState('ready'); // ready, inhale, hold1, exhale, hold2
  const [currentCycle, setCurrentCycle] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);

  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    let interval;

    if (isActive && phase !== 'ready' && phase !== 'complete') {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            moveToNextPhase();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isActive, phase]);

  useEffect(() => {
    if (isActive && phase !== 'ready' && phase !== 'complete') {
      animateBreathing();
    }
  }, [phase]);

  const animateBreathing = () => {
    const { pattern } = selectedExercise;
    let duration = 0;
    let toValue = 1;

    switch (phase) {
      case 'inhale':
        duration = pattern.inhale * 1000;
        toValue = 1.5;
        break;
      case 'hold1':
        duration = pattern.hold1 * 1000;
        toValue = 1.5;
        break;
      case 'exhale':
        duration = pattern.exhale * 1000;
        toValue = 1;
        break;
      case 'hold2':
        duration = pattern.hold2 * 1000;
        toValue = 1;
        break;
    }

    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue,
        duration,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: phase === 'inhale' || phase === 'hold1' ? 0.8 : 0.5,
        duration,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const moveToNextPhase = () => {
    const { pattern, cycles } = selectedExercise;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    switch (phase) {
      case 'inhale':
        if (pattern.hold1 > 0) {
          setPhase('hold1');
          setTimeLeft(pattern.hold1);
        } else {
          setPhase('exhale');
          setTimeLeft(pattern.exhale);
        }
        break;
      case 'hold1':
        setPhase('exhale');
        setTimeLeft(pattern.exhale);
        break;
      case 'exhale':
        if (pattern.hold2 > 0) {
          setPhase('hold2');
          setTimeLeft(pattern.hold2);
        } else {
          completeCycle();
        }
        break;
      case 'hold2':
        completeCycle();
        break;
    }
  };

  const completeCycle = () => {
    const { pattern, cycles } = selectedExercise;
    const nextCycle = currentCycle + 1;

    if (nextCycle >= cycles) {
      setPhase('complete');
      setIsActive(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      setCurrentCycle(nextCycle);
      setPhase('inhale');
      setTimeLeft(pattern.inhale);
    }
  };

  const startExercise = () => {
    setIsActive(true);
    setPhase('inhale');
    setCurrentCycle(0);
    setTimeLeft(selectedExercise.pattern.inhale);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const stopExercise = () => {
    setIsActive(false);
    setPhase('ready');
    setCurrentCycle(0);
    setTimeLeft(0);
    scaleAnim.setValue(1);
    opacityAnim.setValue(0.5);
  };

  const getPhaseText = () => {
    switch (phase) {
      case 'ready':
        return 'Ready';
      case 'inhale':
        return 'Breathe In';
      case 'hold1':
        return 'Hold';
      case 'exhale':
        return 'Breathe Out';
      case 'hold2':
        return 'Hold';
      case 'complete':
        return 'Complete!';
      default:
        return '';
    }
  };

  const getPhaseColor = () => {
    switch (phase) {
      case 'inhale':
        return colors.breathwork;
      case 'hold1':
      case 'hold2':
        return colors.warning;
      case 'exhale':
        return colors.success;
      case 'complete':
        return colors.success;
      default:
        return colors.primary;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Exercise Selector */}
        {!isActive && phase !== 'complete' && (
          <>
            <Text style={styles.sectionTitle}>Choose Exercise</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.exerciseScroll}
              contentContainerStyle={styles.exerciseList}
            >
              {breathingExercises.map((exercise) => (
                <TouchableOpacity
                  key={exercise.id}
                  style={[
                    styles.exerciseCard,
                    selectedExercise.id === exercise.id && styles.exerciseCardActive,
                  ]}
                  onPress={() => setSelectedExercise(exercise)}
                >
                  <View style={[styles.exerciseIcon, { backgroundColor: `${colors.breathwork}30` }]}>
                    <Ionicons name={exercise.icon} size={24} color={colors.breathwork} />
                  </View>
                  <Text style={styles.exerciseName}>{exercise.name}</Text>
                  <Text style={styles.exerciseDuration}>{exercise.duration}</Text>
                  <View style={[styles.difficultyBadge, getDifficultyStyle(exercise.difficulty)]}>
                    <Text style={styles.difficultyText}>{exercise.difficulty}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Exercise Details */}
            <View style={styles.detailsCard}>
              <Text style={styles.detailsTitle}>{selectedExercise.name}</Text>
              <Text style={styles.detailsDescription}>{selectedExercise.description}</Text>

              <View style={styles.patternContainer}>
                <View style={styles.patternItem}>
                  <Text style={styles.patternValue}>{selectedExercise.pattern.inhale}s</Text>
                  <Text style={styles.patternLabel}>Inhale</Text>
                </View>
                {selectedExercise.pattern.hold1 > 0 && (
                  <View style={styles.patternItem}>
                    <Text style={styles.patternValue}>{selectedExercise.pattern.hold1}s</Text>
                    <Text style={styles.patternLabel}>Hold</Text>
                  </View>
                )}
                <View style={styles.patternItem}>
                  <Text style={styles.patternValue}>{selectedExercise.pattern.exhale}s</Text>
                  <Text style={styles.patternLabel}>Exhale</Text>
                </View>
                {selectedExercise.pattern.hold2 > 0 && (
                  <View style={styles.patternItem}>
                    <Text style={styles.patternValue}>{selectedExercise.pattern.hold2}s</Text>
                    <Text style={styles.patternLabel}>Hold</Text>
                  </View>
                )}
              </View>

              <Text style={styles.benefitsTitle}>Benefits</Text>
              <View style={styles.benefitsList}>
                {selectedExercise.benefits.map((benefit, index) => (
                  <View key={index} style={styles.benefitItem}>
                    <Ionicons name="checkmark-circle" size={16} color={colors.success} />
                    <Text style={styles.benefitText}>{benefit}</Text>
                  </View>
                ))}
              </View>
            </View>
          </>
        )}

        {/* Breathing Animation */}
        {(isActive || phase === 'complete') && (
          <View style={styles.animationContainer}>
            <View style={styles.cycleIndicator}>
              <Text style={styles.cycleText}>
                Cycle {currentCycle + 1} of {selectedExercise.cycles}
              </Text>
            </View>

            <View style={styles.breathingCircleContainer}>
              <Animated.View
                style={[
                  styles.breathingCircle,
                  {
                    transform: [{ scale: scaleAnim }],
                    opacity: opacityAnim,
                    backgroundColor: getPhaseColor(),
                  },
                ]}
              />
              <View style={styles.breathingContent}>
                <Text style={[styles.phaseText, { color: getPhaseColor() }]}>
                  {getPhaseText()}
                </Text>
                {phase !== 'ready' && phase !== 'complete' && (
                  <Text style={styles.timerText}>{timeLeft}</Text>
                )}
              </View>
            </View>

            {phase === 'complete' && (
              <View style={styles.completeContainer}>
                <Ionicons name="checkmark-circle" size={64} color={colors.success} />
                <Text style={styles.completeText}>Great job!</Text>
                <Text style={styles.completeSubtext}>
                  You completed {selectedExercise.cycles} cycles of {selectedExercise.name}
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          {!isActive && phase === 'ready' && (
            <Button title="Start Breathing" onPress={startExercise} size="large" />
          )}
          {isActive && (
            <Button title="Stop" onPress={stopExercise} variant="outline" size="large" />
          )}
          {phase === 'complete' && (
            <>
              <Button title="Do Again" onPress={startExercise} size="large" />
              <Button
                title="Choose Another"
                onPress={stopExercise}
                variant="outline"
                size="large"
                style={{ marginTop: spacing.sm }}
              />
            </>
          )}
        </View>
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
    paddingBottom: spacing.xxl,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
  },
  exerciseScroll: {
    marginHorizontal: -spacing.lg,
    marginBottom: spacing.lg,
  },
  exerciseList: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  exerciseCard: {
    width: 140,
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  exerciseCardActive: {
    borderColor: colors.breathwork,
  },
  exerciseIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  exerciseName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 4,
  },
  exerciseDuration: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  difficultyBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: borderRadius.sm,
  },
  difficultyText: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.text,
  },
  detailsCard: {
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  detailsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  detailsDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: spacing.lg,
  },
  patternContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.backgroundLight,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  patternItem: {
    alignItems: 'center',
  },
  patternValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.breathwork,
  },
  patternLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  benefitsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  benefitsList: {
    gap: spacing.xs,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  benefitText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  animationContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 400,
  },
  cycleIndicator: {
    marginBottom: spacing.xl,
  },
  cycleText: {
    fontSize: 16,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  breathingCircleContainer: {
    width: width * 0.7,
    height: width * 0.7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  breathingCircle: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 999,
  },
  breathingContent: {
    alignItems: 'center',
  },
  phaseText: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: spacing.sm,
  },
  timerText: {
    fontSize: 64,
    fontWeight: 'bold',
    color: colors.text,
  },
  completeContainer: {
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  completeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: spacing.md,
  },
  completeSubtext: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  buttonContainer: {
    marginTop: spacing.lg,
  },
});
