import React, { useState, useEffect, useRef } from 'react';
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
import { meditationSessions } from '../../data/exercises';
import { Button } from '../../components/Button';

export default function MeditationScreen({ navigation }) {
  const [selectedSession, setSelectedSession] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [totalTime, setTotalTime] = useState(0);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    let interval;
    if (isPlaying && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            handleComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, timeRemaining]);

  useEffect(() => {
    if (isPlaying) {
      startPulseAnimation();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isPlaying]);

  const startPulseAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const startSession = (session) => {
    const durationMinutes = parseInt(session.duration);
    const durationSeconds = durationMinutes * 60;
    setSelectedSession(session);
    setTotalTime(durationSeconds);
    setTimeRemaining(durationSeconds);
    setIsPlaying(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleComplete = () => {
    setIsPlaying(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const resetSession = () => {
    setSelectedSession(null);
    setIsPlaying(false);
    setTimeRemaining(0);
    setTotalTime(0);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgress = () => {
    if (totalTime === 0) return 0;
    return ((totalTime - timeRemaining) / totalTime) * 100;
  };

  if (selectedSession) {
    return (
      <SafeAreaView style={styles.container} edges={['bottom']}>
        <View style={styles.sessionContainer}>
          <LinearGradient
            colors={[selectedSession.color + '40', colors.background]}
            style={styles.sessionGradient}
          >
            {/* Session Info */}
            <View style={styles.sessionHeader}>
              <Text style={styles.sessionCategory}>{selectedSession.category}</Text>
              <Text style={styles.sessionName}>{selectedSession.name}</Text>
              <Text style={styles.sessionDescription}>{selectedSession.description}</Text>
            </View>

            {/* Animated Circle */}
            <View style={styles.meditationCircleContainer}>
              <Animated.View
                style={[
                  styles.meditationCircle,
                  {
                    backgroundColor: selectedSession.color + '30',
                    transform: [{ scale: pulseAnim }],
                  },
                ]}
              />
              <Animated.View
                style={[
                  styles.meditationCircleInner,
                  {
                    backgroundColor: selectedSession.color + '50',
                    transform: [{ scale: pulseAnim }],
                  },
                ]}
              />
              <View style={styles.timerContainer}>
                <Text style={styles.timerText}>{formatTime(timeRemaining)}</Text>
                <Text style={styles.timerLabel}>
                  {isPlaying ? 'Remaining' : timeRemaining === 0 ? 'Complete' : 'Paused'}
                </Text>
              </View>
            </View>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${getProgress()}%`, backgroundColor: selectedSession.color },
                  ]}
                />
              </View>
              <View style={styles.progressLabels}>
                <Text style={styles.progressText}>
                  {formatTime(totalTime - timeRemaining)}
                </Text>
                <Text style={styles.progressText}>{formatTime(totalTime)}</Text>
              </View>
            </View>

            {/* Controls */}
            <View style={styles.controlsContainer}>
              <TouchableOpacity style={styles.controlButton} onPress={() => setTimeRemaining(Math.max(0, timeRemaining - 30))}>
                <Ionicons name="play-back" size={28} color={colors.text} />
                <Text style={styles.controlLabel}>-30s</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.playButton, { backgroundColor: selectedSession.color }]}
                onPress={togglePlayPause}
              >
                <Ionicons
                  name={isPlaying ? 'pause' : 'play'}
                  size={36}
                  color={colors.text}
                />
              </TouchableOpacity>

              <TouchableOpacity style={styles.controlButton} onPress={() => setTimeRemaining(Math.min(totalTime, timeRemaining + 30))}>
                <Ionicons name="play-forward" size={28} color={colors.text} />
                <Text style={styles.controlLabel}>+30s</Text>
              </TouchableOpacity>
            </View>

            {/* Exit Button */}
            <Button
              title="End Session"
              onPress={resetSession}
              variant="outline"
              style={styles.endButton}
            />

            {/* Guidance Text */}
            {isPlaying && (
              <View style={styles.guidanceContainer}>
                <Text style={styles.guidanceText}>
                  {getGuidanceText(selectedSession.category, totalTime - timeRemaining)}
                </Text>
              </View>
            )}
          </LinearGradient>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Featured Session */}
        <Text style={styles.sectionTitle}>Featured</Text>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => startSession(meditationSessions[0])}
        >
          <LinearGradient
            colors={[meditationSessions[0].color, meditationSessions[0].color + '80']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.featuredCard}
          >
            <View style={styles.featuredIcon}>
              <Ionicons name={meditationSessions[0].icon} size={32} color={colors.text} />
            </View>
            <Text style={styles.featuredTitle}>{meditationSessions[0].name}</Text>
            <Text style={styles.featuredDescription}>{meditationSessions[0].description}</Text>
            <View style={styles.featuredMeta}>
              <View style={styles.durationBadge}>
                <Ionicons name="time-outline" size={14} color={colors.text} />
                <Text style={styles.durationText}>{meditationSessions[0].duration}</Text>
              </View>
              <View style={styles.playBadge}>
                <Ionicons name="play" size={20} color={colors.text} />
              </View>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* Session Categories */}
        <Text style={styles.sectionTitle}>All Sessions</Text>
        {meditationSessions.slice(1).map((session) => (
          <TouchableOpacity
            key={session.id}
            style={styles.sessionCard}
            activeOpacity={0.8}
            onPress={() => startSession(session)}
          >
            <View style={[styles.sessionIcon, { backgroundColor: session.color + '30' }]}>
              <Ionicons name={session.icon} size={24} color={session.color} />
            </View>
            <View style={styles.sessionInfo}>
              <Text style={styles.sessionCardTitle}>{session.name}</Text>
              <Text style={styles.sessionCardDescription}>{session.description}</Text>
              <View style={styles.sessionMeta}>
                <Ionicons name="time-outline" size={12} color={colors.textSecondary} />
                <Text style={styles.sessionMetaText}>{session.duration}</Text>
                <View style={[styles.categoryTag, { backgroundColor: session.color + '20' }]}>
                  <Text style={[styles.categoryTagText, { color: session.color }]}>
                    {session.category}
                  </Text>
                </View>
              </View>
            </View>
            <Ionicons name="play-circle" size={36} color={session.color} />
          </TouchableOpacity>
        ))}

        {/* Quick Timer */}
        <Text style={styles.sectionTitle}>Quick Timer</Text>
        <View style={styles.quickTimerContainer}>
          {[5, 10, 15, 20].map((minutes) => (
            <TouchableOpacity
              key={minutes}
              style={styles.quickTimerButton}
              onPress={() => startSession({
                id: `quick-${minutes}`,
                name: `${minutes} Min Meditation`,
                description: 'Custom meditation timer',
                duration: `${minutes} min`,
                category: 'Custom',
                icon: 'timer-outline',
                color: colors.primary,
              })}
            >
              <Text style={styles.quickTimerValue}>{minutes}</Text>
              <Text style={styles.quickTimerLabel}>min</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

const getGuidanceText = (category, elapsed) => {
  const messages = {
    Mindfulness: [
      'Focus on your breath...',
      'Notice the sensations in your body...',
      'Let thoughts pass like clouds...',
      'Stay present in this moment...',
      'Breathe deeply and relax...',
    ],
    Recovery: [
      'Scan your body for tension...',
      'Release any tightness you feel...',
      'Allow your muscles to relax...',
      'Feel the recovery happening...',
      'Your body is healing...',
    ],
    Performance: [
      'Visualize your success...',
      'Feel your strength building...',
      'You are capable of greatness...',
      'Focus on your goals...',
      'Believe in yourself...',
    ],
    Sleep: [
      'Let go of the day\'s worries...',
      'Feel yourself getting sleepy...',
      'Your body is becoming heavy...',
      'Drift into peaceful rest...',
      'Sleep is coming naturally...',
    ],
    Relaxation: [
      'Release all tension...',
      'You are safe and calm...',
      'Let peace wash over you...',
      'Breathe out stress...',
      'Feel completely relaxed...',
    ],
  };

  const categoryMessages = messages[category] || messages.Mindfulness;
  const index = Math.floor((elapsed / 30) % categoryMessages.length);
  return categoryMessages[index];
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  featuredCard: {
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    ...shadows.medium,
  },
  featuredIcon: {
    width: 64,
    height: 64,
    borderRadius: borderRadius.md,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  featuredTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  featuredDescription: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: spacing.md,
  },
  featuredMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  durationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: borderRadius.round,
  },
  durationText: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '500',
  },
  playBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sessionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadows.small,
  },
  sessionIcon: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  sessionInfo: {
    flex: 1,
  },
  sessionCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  sessionCardDescription: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  sessionMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sessionMetaText: {
    fontSize: 12,
    color: colors.textSecondary,
    marginRight: spacing.sm,
  },
  categoryTag: {
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: borderRadius.sm,
  },
  categoryTagText: {
    fontSize: 10,
    fontWeight: '600',
  },
  quickTimerContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  quickTimerButton: {
    flex: 1,
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  quickTimerValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
  },
  quickTimerLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  bottomPadding: {
    height: 20,
  },
  // Session playing styles
  sessionContainer: {
    flex: 1,
  },
  sessionGradient: {
    flex: 1,
    padding: spacing.lg,
    alignItems: 'center',
  },
  sessionHeader: {
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  sessionCategory: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
    marginBottom: spacing.xs,
  },
  sessionName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  sessionDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  meditationCircleContainer: {
    width: 250,
    height: 250,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.xl,
  },
  meditationCircle: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 125,
  },
  meditationCircleInner: {
    position: 'absolute',
    width: '70%',
    height: '70%',
    borderRadius: 100,
  },
  timerContainer: {
    alignItems: 'center',
  },
  timerText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: colors.text,
  },
  timerLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  progressContainer: {
    width: '100%',
    marginBottom: spacing.xl,
  },
  progressBar: {
    height: 6,
    backgroundColor: colors.backgroundCard,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
  },
  progressText: {
    fontSize: 12,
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
    alignItems: 'center',
  },
  controlLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  endButton: {
    marginBottom: spacing.lg,
  },
  guidanceContainer: {
    padding: spacing.lg,
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    width: '100%',
  },
  guidanceText: {
    fontSize: 18,
    fontStyle: 'italic',
    color: colors.text,
    textAlign: 'center',
    lineHeight: 26,
  },
});
