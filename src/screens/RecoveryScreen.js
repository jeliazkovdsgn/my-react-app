import React, { useState } from 'react';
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
import { FeatureCard } from '../components/Card';
import { recoveryTips } from '../data/exercises';

const recoveryFeatures = [
  {
    id: 'breathwork',
    title: 'Breath Work',
    description: 'Guided breathing exercises for relaxation and focus',
    icon: 'cloud-outline',
    color: colors.breathwork,
    screen: 'BreathWork',
    duration: '3-10 min',
  },
  {
    id: 'meditation',
    title: 'Meditation',
    description: 'Mindfulness sessions for mental clarity and recovery',
    icon: 'leaf-outline',
    color: colors.meditation,
    screen: 'Meditation',
    duration: '5-20 min',
  },
  {
    id: 'stretching',
    title: 'Stretching',
    description: 'Flexibility routines for muscle recovery',
    icon: 'body-outline',
    color: colors.stretching,
    screen: 'Stretching',
    duration: '8-30 min',
  },
  {
    id: 'sleep',
    title: 'Sleep Recovery',
    description: 'Track and improve your sleep quality',
    icon: 'moon-outline',
    color: colors.sleep,
    screen: 'Sleep',
    duration: 'Overnight',
  },
];

export default function RecoveryScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All', icon: 'apps-outline' },
    { id: 'physical', label: 'Physical', icon: 'body-outline' },
    { id: 'mental', label: 'Mental', icon: 'brain-outline' },
    { id: 'sleep', label: 'Sleep', icon: 'moon-outline' },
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
          <Text style={styles.title}>Recovery</Text>
          <Text style={styles.subtitle}>Tools to help your body and mind recover</Text>
        </View>

        {/* Quick Stats */}
        <LinearGradient
          colors={colors.gradients.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.statsCard}
        >
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Ionicons name="flame-outline" size={24} color={colors.text} />
              <Text style={styles.statValue}>156</Text>
              <Text style={styles.statLabel}>Streak Days</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Ionicons name="time-outline" size={24} color={colors.text} />
              <Text style={styles.statValue}>42h</Text>
              <Text style={styles.statLabel}>This Month</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Ionicons name="trophy-outline" size={24} color={colors.text} />
              <Text style={styles.statValue}>12</Text>
              <Text style={styles.statLabel}>Achievements</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Category Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesScroll}
          contentContainerStyle={styles.categoriesContainer}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryButton,
                selectedCategory === category.id && styles.categoryButtonActive,
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <Ionicons
                name={category.icon}
                size={18}
                color={selectedCategory === category.id ? colors.text : colors.textSecondary}
              />
              <Text
                style={[
                  styles.categoryLabel,
                  selectedCategory === category.id && styles.categoryLabelActive,
                ]}
              >
                {category.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Recovery Features */}
        <Text style={styles.sectionTitle}>Recovery Programs</Text>
        {recoveryFeatures.map((feature) => (
          <FeatureCard
            key={feature.id}
            title={feature.title}
            description={feature.description}
            icon={feature.icon}
            color={feature.color}
            duration={feature.duration}
            onPress={() => navigation.navigate(feature.screen)}
          />
        ))}

        {/* Recovery Tips */}
        <Text style={styles.sectionTitle}>Recovery Tips</Text>
        <View style={styles.tipsGrid}>
          {recoveryTips.map((tip) => (
            <TouchableOpacity key={tip.id} style={styles.tipCard} activeOpacity={0.8}>
              <View style={[styles.tipIconContainer, { backgroundColor: `${tip.color}20` }]}>
                <Ionicons name={tip.icon} size={24} color={tip.color} />
              </View>
              <Text style={styles.tipTitle}>{tip.title}</Text>
              <Text style={styles.tipDescription} numberOfLines={2}>
                {tip.description}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActionsRow}>
          <TouchableOpacity
            style={styles.quickAction}
            onPress={() => navigation.navigate('BreathWork')}
          >
            <LinearGradient
              colors={colors.gradients.breathwork}
              style={styles.quickActionGradient}
            >
              <Ionicons name="cloud-outline" size={28} color={colors.text} />
              <Text style={styles.quickActionText}>Quick Breathe</Text>
              <Text style={styles.quickActionDuration}>2 min</Text>
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickAction}
            onPress={() => navigation.navigate('Stretching')}
          >
            <LinearGradient
              colors={colors.gradients.stretching}
              style={styles.quickActionGradient}
            >
              <Ionicons name="body-outline" size={28} color={colors.text} />
              <Text style={styles.quickActionText}>Quick Stretch</Text>
              <Text style={styles.quickActionDuration}>5 min</Text>
            </LinearGradient>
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
  statsCard: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statDivider: {
    width: 1,
    height: 50,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: spacing.xs,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },
  categoriesScroll: {
    marginHorizontal: -spacing.lg,
    marginBottom: spacing.lg,
  },
  categoriesContainer: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.round,
    backgroundColor: colors.backgroundCard,
    gap: spacing.xs,
  },
  categoryButtonActive: {
    backgroundColor: colors.primary,
  },
  categoryLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  categoryLabelActive: {
    color: colors.text,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  tipsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  tipCard: {
    width: '48%',
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    ...shadows.small,
  },
  tipIconContainer: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  tipTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  tipDescription: {
    fontSize: 12,
    color: colors.textSecondary,
    lineHeight: 16,
  },
  quickActionsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  quickAction: {
    flex: 1,
  },
  quickActionGradient: {
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    ...shadows.medium,
  },
  quickActionText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginTop: spacing.sm,
  },
  quickActionDuration: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },
  bottomPadding: {
    height: 20,
  },
});
