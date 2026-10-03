import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity 
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Sparkles, 
  Check, 
  X, 
  HelpCircle, 
  ArrowRight, 
  CheckCircle2, 
  RefreshCcw,
  AlertCircle
} from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../../src/theme';
import { useHousehold } from '../../src/context/HouseholdContext';
import { Header } from '../../src/components/Header';
import { CameraScanFrame } from '../../src/components/CameraScanFrame';
import { AIThinkingOverlay } from '../../src/components/AIThinkingOverlay';
import { Button } from '../../src/components/Button';
import { Card } from '../../src/components/Card';
import { KitchenDiffItem } from '../../src/types';

export default function KitchenScanScreen() {
  const router = useRouter();
  const { kitchenDiff, confirmKitchenDiff, dismissKitchenDiff, showToast } = useHousehold();

  const [step, setStep] = useState<'camera' | 'analyzing' | 'diff'>('camera');

  const handleCapture = () => {
    setStep('analyzing');
  };

  const handleAnalysisComplete = () => {
    setStep('diff');
  };

  const handleDone = () => {
    showToast('Household inventory updated with detected kitchen changes.');
    router.replace('/what-changed');
  };

  if (step === 'camera') {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <Header title="Kitchen Visual Scan" showBack={true} showNotif={false} />
        <CameraScanFrame
          instructionText="Scan pantry shelf, kitchen counter, or fridge"
          subText="GharLoop AI will visually compare with your last scan (Yesterday 4 PM)"
          aspectRatio={1.2}
          actionButtonTitle="Capture & Detect Changes"
          onCapture={handleCapture}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <AIThinkingOverlay
        visible={step === 'analyzing'}
        steps={[
          'Aligning visual viewpoint with yesterday’s 4:00 PM scan...',
          'Detecting pantry items & bounding containers...',
          'Measuring volume levels & object presence...',
          'Calculating consumption delta...',
        ]}
        durationMs={2200}
        onComplete={handleAnalysisComplete}
      />

      <Header title="Kitchen Diff Detected" showBack={true} showNotif={false} />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Visual Comparison Header */}
        <View style={styles.summaryBanner}>
          <View style={styles.badgeRow}>
            <Sparkles size={16} color={Colors.attention} />
            <Text style={styles.badgeText}>AI Visual Difference Engine</Text>
          </View>
          <Text style={styles.bannerTitle}>3 Household Changes Detected</Text>
          <Text style={styles.bannerSubtitle}>
            Compared with baseline scan: <Text style={{ fontWeight: '700' }}>Yesterday, 4:15 PM</Text>
          </Text>
        </View>

        {/* Change Diff Cards */}
        <View style={styles.diffList}>
          {kitchenDiff.map((item) => {
            const isConfirmed = item.status === 'confirmed';
            const isDismissed = item.status === 'dismissed';

            return (
              <Card
                key={item.id}
                variant="elevated"
                style={[
                  styles.diffCard,
                  isConfirmed && styles.diffCardConfirmed,
                  isDismissed && styles.diffCardDismissed,
                ]}
              >
                <View style={styles.diffTopRow}>
                  <View style={styles.diffEmojiCircle}>
                    <Text style={{ fontSize: 24 }}>{item.emoji}</Text>
                  </View>

                  <View style={styles.diffInfo}>
                    <View style={styles.changeTypeRow}>
                      <Text
                        style={[
                          styles.changeTypeLabel,
                          item.changeType === 'finished'
                            ? { color: Colors.danger }
                            : item.changeType === 'reduced'
                            ? { color: Colors.warning }
                            : item.changeType === 'uncertain'
                            ? { color: Colors.info }
                            : { color: Colors.success },
                        ]}
                      >
                        {item.changeType === 'finished'
                          ? 'CONSUMED / FINISHED'
                          : item.changeType === 'reduced'
                          ? 'QUANTITY REDUCED'
                          : item.changeType === 'uncertain'
                          ? 'POTENTIAL CONSUMPTION'
                          : 'STILL PRESENT'}
                      </Text>
                    </View>
                    <Text style={styles.diffName}>{item.name}</Text>
                  </View>
                </View>

                <Text style={styles.diffDesc}>{item.description}</Text>

                <View style={styles.quantityCompare}>
                  <View style={styles.compareCol}>
                    <Text style={styles.compareLabel}>Previous Scan</Text>
                    <Text style={styles.compareVal}>{item.previousQuantity}</Text>
                  </View>
                  <Text style={styles.compareArrow}>→</Text>
                  <View style={styles.compareCol}>
                    <Text style={styles.compareLabel}>Now Detected</Text>
                    <Text style={[styles.compareVal, { color: Colors.primaryDark }]}>
                      {item.detectedQuantity}
                    </Text>
                  </View>
                </View>

                {/* Actions */}
                {item.status === 'pending' && (
                  <View style={styles.actionButtonsRow}>
                    <Button
                      title="Confirm Change"
                      onPress={() => confirmKitchenDiff(item.id)}
                      variant="primary"
                      size="sm"
                      icon={<Check size={14} color="#FFFFFF" />}
                      style={{ flex: 1 }}
                    />
                    <Button
                      title="Not Now"
                      onPress={() => dismissKitchenDiff(item.id)}
                      variant="outline"
                      size="sm"
                      style={{ flex: 1 }}
                    />
                  </View>
                )}

                {isConfirmed && (
                  <View style={styles.statusBannerConfirmed}>
                    <CheckCircle2 size={14} color={Colors.success} />
                    <Text style={styles.statusConfirmedText}>Confirmed & Updated</Text>
                  </View>
                )}

                {isDismissed && (
                  <View style={styles.statusBannerDismissed}>
                    <Text style={styles.statusDismissedText}>Dismissed</Text>
                  </View>
                )}
              </Card>
            );
          })}
        </View>
      </ScrollView>

      {/* Bottom Completion Bar */}
      <View style={styles.bottomBar}>
        <Button
          title="Apply & Save to Household Memory"
          onPress={handleDone}
          variant="primary"
          size="lg"
          fullWidth
          icon={<Sparkles size={18} color="#FFFFFF" />}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.xxxl,
  },
  summaryBanner: {
    backgroundColor: '#FDF1EB',
    padding: Spacing.lg,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(217, 119, 69, 0.2)',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  badgeText: {
    ...Typography.caption,
    fontWeight: '700',
    color: Colors.attention,
    letterSpacing: 0.3,
  },
  bannerTitle: {
    ...Typography.heading2,
    color: '#9C4212',
  },
  bannerSubtitle: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  diffList: {
    gap: Spacing.md,
  },
  diffCard: {
    padding: Spacing.md,
  },
  diffCardConfirmed: {
    borderColor: Colors.success,
    backgroundColor: '#F9FDFB',
  },
  diffCardDismissed: {
    opacity: 0.5,
  },
  diffTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  diffEmojiCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surfaceAlt,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  diffInfo: {
    flex: 1,
  },
  changeTypeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  changeTypeLabel: {
    ...Typography.caption,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  diffName: {
    ...Typography.subheading,
    color: Colors.textPrimary,
    marginTop: 2,
  },
  diffDesc: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
    lineHeight: 18,
  },
  quantityCompare: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surfaceAlt,
    padding: Spacing.sm,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.sm,
  },
  compareCol: {
    flex: 1,
  },
  compareLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  compareVal: {
    ...Typography.bodySmall,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 1,
  },
  compareArrow: {
    ...Typography.bodyMedium,
    color: Colors.textSecondary,
    fontWeight: '700',
    paddingHorizontal: Spacing.sm,
  },
  actionButtonsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  statusBannerConfirmed: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    backgroundColor: Colors.successSoft,
    paddingVertical: 6,
    borderRadius: BorderRadius.sm,
  },
  statusConfirmedText: {
    ...Typography.caption,
    fontWeight: '700',
    color: Colors.success,
  },
  statusBannerDismissed: {
    alignItems: 'center',
    paddingVertical: 4,
  },
  statusDismissedText: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  bottomBar: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    ...Shadows.md,
  },
});
