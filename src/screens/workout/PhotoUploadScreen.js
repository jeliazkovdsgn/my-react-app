import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as Haptics from 'expo-haptics';
import { colors, spacing, borderRadius, shadows } from '../../utils/theme';
import { Button } from '../../components/Button';
import { analyzeTrainingPhoto } from '../../data/wearableData';

export default function PhotoUploadScreen({ navigation }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const pickImage = async (useCamera = false) => {
    try {
      let result;

      if (useCamera) {
        const cameraPermission = await ImagePicker.requestCameraPermissionsAsync();
        if (cameraPermission.status !== 'granted') {
          Alert.alert('Permission needed', 'Camera permission is required to take photos.');
          return;
        }
        result = await ImagePicker.launchCameraAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          aspect: [4, 3],
          quality: 0.8,
        });
      } else {
        const libraryPermission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (libraryPermission.status !== 'granted') {
          Alert.alert('Permission needed', 'Photo library permission is required.');
          return;
        }
        result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          aspect: [4, 3],
          quality: 0.8,
        });
      }

      if (!result.canceled && result.assets[0]) {
        setSelectedImage(result.assets[0].uri);
        setAnalysis(null);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    // Simulate analysis delay
    setTimeout(() => {
      const result = analyzeTrainingPhoto(selectedImage);
      setAnalysis(result);
      setIsAnalyzing(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }, 2000);
  };

  const resetAnalysis = () => {
    setSelectedImage(null);
    setAnalysis(null);
  };

  const getFormColor = (form) => {
    switch (form) {
      case 'Excellent':
        return colors.success;
      case 'Good':
        return colors.warning;
      case 'Needs Improvement':
        return colors.error;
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
        {!selectedImage ? (
          // Upload Options
          <>
            <View style={styles.headerSection}>
              <LinearGradient
                colors={colors.gradients.success}
                style={styles.headerIcon}
              >
                <Ionicons name="camera" size={40} color={colors.text} />
              </LinearGradient>
              <Text style={styles.headerTitle}>Analyze Your Training</Text>
              <Text style={styles.headerDescription}>
                Upload or capture a photo of your workout to get AI-powered form analysis
                and personalized suggestions.
              </Text>
            </View>

            <View style={styles.uploadOptions}>
              <TouchableOpacity
                style={styles.uploadOption}
                onPress={() => pickImage(true)}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={[`${colors.primary}30`, `${colors.primary}10`]}
                  style={styles.uploadOptionGradient}
                >
                  <View style={[styles.uploadOptionIcon, { backgroundColor: `${colors.primary}30` }]}>
                    <Ionicons name="camera" size={32} color={colors.primary} />
                  </View>
                  <Text style={styles.uploadOptionTitle}>Take Photo</Text>
                  <Text style={styles.uploadOptionDescription}>
                    Capture your workout form in real-time
                  </Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.uploadOption}
                onPress={() => pickImage(false)}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={[`${colors.success}30`, `${colors.success}10`]}
                  style={styles.uploadOptionGradient}
                >
                  <View style={[styles.uploadOptionIcon, { backgroundColor: `${colors.success}30` }]}>
                    <Ionicons name="images" size={32} color={colors.success} />
                  </View>
                  <Text style={styles.uploadOptionTitle}>Upload Photo</Text>
                  <Text style={styles.uploadOptionDescription}>
                    Choose from your photo library
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>

            {/* Tips Section */}
            <View style={styles.tipsSection}>
              <Text style={styles.tipsTitle}>Tips for Best Results</Text>
              <View style={styles.tipItem}>
                <Ionicons name="checkmark-circle" size={20} color={colors.success} />
                <Text style={styles.tipText}>Ensure good lighting in your photo</Text>
              </View>
              <View style={styles.tipItem}>
                <Ionicons name="checkmark-circle" size={20} color={colors.success} />
                <Text style={styles.tipText}>Capture your full body in the frame</Text>
              </View>
              <View style={styles.tipItem}>
                <Ionicons name="checkmark-circle" size={20} color={colors.success} />
                <Text style={styles.tipText}>Take photos from multiple angles</Text>
              </View>
              <View style={styles.tipItem}>
                <Ionicons name="checkmark-circle" size={20} color={colors.success} />
                <Text style={styles.tipText}>Wear fitted clothing for better analysis</Text>
              </View>
            </View>
          </>
        ) : (
          // Image Preview & Analysis
          <>
            <View style={styles.imagePreviewContainer}>
              <Image source={{ uri: selectedImage }} style={styles.imagePreview} />
              <TouchableOpacity style={styles.changeImageButton} onPress={resetAnalysis}>
                <Ionicons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            {!analysis && !isAnalyzing && (
              <Button
                title="Analyze Training Form"
                onPress={analyzeImage}
                size="large"
                icon={<Ionicons name="analytics" size={20} color={colors.text} />}
              />
            )}

            {isAnalyzing && (
              <View style={styles.analyzingContainer}>
                <View style={styles.analyzingSpinner}>
                  <Ionicons name="sync" size={32} color={colors.primary} />
                </View>
                <Text style={styles.analyzingText}>Analyzing your form...</Text>
                <Text style={styles.analyzingSubtext}>
                  Our AI is evaluating your technique
                </Text>
              </View>
            )}

            {analysis && (
              <View style={styles.analysisContainer}>
                {/* Form Score */}
                <View style={styles.formScoreCard}>
                  <View style={[styles.formBadge, { backgroundColor: getFormColor(analysis.form) }]}>
                    <Text style={styles.formBadgeText}>{analysis.form}</Text>
                  </View>
                  <Text style={styles.formLabel}>Form Assessment</Text>
                </View>

                {/* Muscles Worked */}
                <View style={styles.analysisCard}>
                  <Text style={styles.analysisCardTitle}>Muscles Worked</Text>
                  <View style={styles.musclesList}>
                    {analysis.musclesWorked.map((muscle, index) => (
                      <View key={index} style={styles.muscleTag}>
                        <Text style={styles.muscleTagText}>{muscle}</Text>
                      </View>
                    ))}
                  </View>
                </View>

                {/* Stats */}
                <View style={styles.statsRow}>
                  <View style={styles.statCard}>
                    <Ionicons name="flame" size={24} color={colors.warning} />
                    <Text style={styles.statValue}>{analysis.estimatedCalories}</Text>
                    <Text style={styles.statLabel}>Est. Calories</Text>
                  </View>
                  <View style={styles.statCard}>
                    <Ionicons name="speedometer" size={24} color={colors.primary} />
                    <Text style={styles.statValue}>{analysis.intensity}</Text>
                    <Text style={styles.statLabel}>Intensity</Text>
                  </View>
                </View>

                {/* Suggestions */}
                <View style={styles.analysisCard}>
                  <Text style={styles.analysisCardTitle}>Form Suggestions</Text>
                  {analysis.suggestions.map((suggestion, index) => (
                    <View key={index} style={styles.suggestionItem}>
                      <View style={styles.suggestionNumber}>
                        <Text style={styles.suggestionNumberText}>{index + 1}</Text>
                      </View>
                      <Text style={styles.suggestionText}>{suggestion}</Text>
                    </View>
                  ))}
                </View>

                {/* Action Buttons */}
                <View style={styles.actionButtons}>
                  <Button
                    title="Analyze Another"
                    onPress={resetAnalysis}
                    variant="outline"
                    style={styles.actionButton}
                  />
                  <Button
                    title="Save Analysis"
                    onPress={() => {
                      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                      Alert.alert('Saved!', 'Your analysis has been saved.');
                    }}
                    style={styles.actionButton}
                  />
                </View>
              </View>
            )}
          </>
        )}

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
  headerSection: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  headerIcon: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  headerDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: spacing.md,
  },
  uploadOptions: {
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  uploadOption: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  uploadOptionGradient: {
    padding: spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.lg,
  },
  uploadOptionIcon: {
    width: 64,
    height: 64,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  uploadOptionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  uploadOptionDescription: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  tipsSection: {
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  tipText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  imagePreviewContainer: {
    position: 'relative',
    marginBottom: spacing.lg,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  imagePreview: {
    width: '100%',
    height: 300,
    borderRadius: borderRadius.lg,
  },
  changeImageButton: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  analyzingContainer: {
    alignItems: 'center',
    padding: spacing.xl,
  },
  analyzingSpinner: {
    marginBottom: spacing.md,
  },
  analyzingText: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  analyzingSubtext: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  analysisContainer: {
    marginTop: spacing.md,
  },
  formScoreCard: {
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  formBadge: {
    paddingVertical: 8,
    paddingHorizontal: 24,
    borderRadius: borderRadius.round,
    marginBottom: spacing.sm,
  },
  formBadgeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  formLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  analysisCard: {
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  analysisCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.md,
  },
  musclesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  muscleTag: {
    backgroundColor: `${colors.primary}20`,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: borderRadius.round,
  },
  muscleTagText: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '500',
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.backgroundCard,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: spacing.sm,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  suggestionNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  suggestionNumberText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.text,
  },
  suggestionText: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  actionButton: {
    flex: 1,
  },
  bottomPadding: {
    height: 20,
  },
});
