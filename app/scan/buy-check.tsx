import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView 
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  ShieldAlert, 
  CheckCircle2, 
  Sparkles, 
  HelpCircle, 
  ArrowLeft, 
  RotateCcw, 
  ShoppingCart,
  Plus
} from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../../src/theme';
import { useHousehold } from '../../src/context/HouseholdContext';
import { Header } from '../../src/components/Header';
import { CameraScanFrame } from '../../src/components/CameraScanFrame';
import { AIThinkingOverlay } from '../../src/components/AIThinkingOverlay';
import { Button } from '../../src/components/Button';
import { Card } from '../../src/components/Card';
import { WhyBottomSheet } from '../../src/components/WhyBottomSheet';

type ScannedProductMode = 'ketchup' | 'detergent' | 'tea';

export default function BuyCheckScreen() {
  const router = useRouter();
  const { addShoppingItem, showToast } = useHousehold();

  const [step, setStep] = useState<'camera' | 'analyzing' | 'result'>('camera');
  const [productType, setProductType] = useState<ScannedProductMode>('ketchup');
  const [showWhy, setShowWhy] = useState(false);

  const handleCapture = () => {
    setStep('analyzing');
  };

  const handleAnalysisComplete = () => {
    setStep('result');
  };

  const isDontBuy = productType === 'ketchup';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <AIThinkingOverlay
        visible={step === 'analyzing'}
        steps={[
          'Reading barcode & packaging...',
          'Cross-referencing household pantry stock...',
          'Calculating burn rate & shelf life...',
          'Generating Buy / Don’t Buy recommendation...',
        ]}
        durationMs={2000}
        onComplete={handleAnalysisComplete}
      />

      <Header
        title="In-Store Product Checker"
        subtitle="Check before you buy"
        showBack={true}
      />

      {step === 'camera' ? (
        <View style={styles.cameraContainer}>
          {/* Quick Mock Product Switcher for Hackathon Judges */}
          <View style={styles.demoSwitcher}>
            <Text style={styles.demoSwitcherLabel}>Demo Barcode Scan Preset:</Text>
            <View style={styles.demoButtonsRow}>
              <TouchableOpacity
                style={[styles.demoChip, productType === 'ketchup' && styles.demoChipActive]}
                onPress={() => setProductType('ketchup')}
              >
                <Text style={[styles.demoChipText, productType === 'ketchup' && styles.demoChipTextActive]}>
                  🥫 Ketchup (DON'T BUY)
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.demoChip, productType === 'detergent' && styles.demoChipActive]}
                onPress={() => setProductType('detergent')}
              >
                <Text style={[styles.demoChipText, productType === 'detergent' && styles.demoChipTextActive]}>
                  🧼 Detergent (BUY)
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <CameraScanFrame
            instructionText={`Scan barcode of ${productType === 'ketchup' ? 'Maggi Ketchup' : 'Surf Excel'}`}
            subText="Point camera at product label inside supermarket"
            aspectRatio={1.2}
            actionButtonTitle="Scan & Check Household Stock"
            onCapture={handleCapture}
          />
        </View>
      ) : (
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Result Banner */}
          <View
            style={[
              styles.verdictCard,
              isDontBuy ? styles.verdictCardDontBuy : styles.verdictCardBuy,
            ]}
          >
            <View style={styles.verdictTopRow}>
              <View
                style={[
                  styles.verdictBadge,
                  isDontBuy ? styles.verdictBadgeDontBuy : styles.verdictBadgeBuy,
                ]}
              >
                {isDontBuy ? (
                  <ShieldAlert size={20} color={Colors.attention} />
                ) : (
                  <CheckCircle2 size={20} color={Colors.success} />
                )}
                <Text
                  style={[
                    styles.verdictTitle,
                    isDontBuy ? { color: Colors.attention } : { color: Colors.success },
                  ]}
                >
                  {isDontBuy ? "DON'T BUY THIS ITEM" : 'BUY THIS ITEM'}
                </Text>
              </View>

              <TouchableOpacity
                style={styles.whyBtn}
                onPress={() => setShowWhy(true)}
              >
                <HelpCircle size={14} color={Colors.textSecondary} />
                <Text style={styles.whyBtnText}>Why?</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.productName}>
              {isDontBuy
                ? 'Maggi Rich Tomato Ketchup (1kg)'
                : 'Surf Excel Matic Detergent (2kg)'}
            </Text>

            <Text style={styles.verdictReason}>
              {isDontBuy
                ? 'You already have 2 bottles at home (~1.4 bottles remaining). Typical usage lasts 28 more days.'
                : 'Your current household detergent is at ~10% (~250g remaining). Mom also requested a 2kg restock.'}
            </Text>
          </View>

          {/* Observed Stock Metrics */}
          <View style={styles.metricsGrid}>
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Currently at Home</Text>
              <Text style={styles.metricValue}>
                {isDontBuy ? '2 Bottles (1.4 Full)' : '~250g Box'}
              </Text>
            </View>

            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Household Usage Rate</Text>
              <Text style={styles.metricValue}>
                {isDontBuy ? '1 bottle / 45 days' : '2kg / 42 days'}
              </Text>
            </View>

            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Next Restock Needed</Text>
              <Text style={[styles.metricValue, isDontBuy ? { color: Colors.primary } : { color: Colors.danger }]}>
                {isDontBuy ? 'In ~28 Days (Sept 18)' : 'Due in 2 Days'}
              </Text>
            </View>

            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Financial Impact</Text>
              <Text style={[styles.metricValue, { color: Colors.success }]}>
                {isDontBuy ? 'Save ₹145 Today' : 'Est. ₹390'}
              </Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            {isDontBuy ? (
              <Button
                title="Skip & Put Back on Shelf"
                onPress={() => {
                  showToast('Skipped Ketchup. Saved ₹145!');
                  router.back();
                }}
                variant="warm"
                size="lg"
                fullWidth
              />
            ) : (
              <Button
                title="Add to Shopping Cart"
                onPress={() => {
                  showToast('Added Surf Excel to cart.');
                  router.back();
                }}
                variant="primary"
                size="lg"
                fullWidth
              />
            )}

            <Button
              title="Scan Another Product"
              onPress={() => setStep('camera')}
              variant="outline"
              size="md"
              fullWidth
              icon={<RotateCcw size={16} color={Colors.textPrimary} />}
              style={{ marginTop: Spacing.sm }}
            />
          </View>
        </ScrollView>
      )}

      {/* Why Bottom Sheet */}
      <WhyBottomSheet
        visible={showWhy}
        onClose={() => setShowWhy(false)}
        title={isDontBuy ? "Why you don't need Ketchup" : 'Why you need Surf Excel'}
        itemTitle={isDontBuy ? 'Maggi Rich Tomato Ketchup' : 'Surf Excel Matic Front Load'}
        reasons={
          isDontBuy
            ? [
                '1 unopened 1kg bottle stored in kitchen dry pantry.',
                '1 opened bottle in refrigerator door shelf currently at 70% level.',
                'Household uses ~22 grams per day.',
                'Existing inventory is sufficient until late September.',
              ]
            : [
                'Current washing machine detergent container is at bottom level (~250g).',
                'Family washes clothes daily; 250g lasts ~2 more days.',
                'Mom explicitly requested 2kg box for D-Mart trip yesterday.',
              ]
        }
        predictionText={
          isDontBuy
            ? 'Skipping this purchase prevents unnecessary clutter and saves ₹145.'
            : 'Purchasing today ensures zero laundry interruption.'
        }
        sourceDataPoints={[
          { label: 'Pantry Stock', value: isDontBuy ? '2 Bottles' : '1 Box (Low)' },
          { label: 'Burn Rate', value: isDontBuy ? '45d / bottle' : '42d / box' },
          { label: 'Confidence', value: '98%' },
          { label: 'Status', value: isDontBuy ? 'Skip Recommended' : 'Must Buy' },
        ]}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  cameraContainer: {
    flex: 1,
  },
  demoSwitcher: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  demoSwitcherLabel: {
    ...Typography.caption,
    fontWeight: '700',
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  demoButtonsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  demoChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: BorderRadius.round,
    backgroundColor: Colors.surfaceAlt,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  demoChipActive: {
    backgroundColor: Colors.primarySoft,
    borderColor: Colors.primary,
  },
  demoChipText: {
    ...Typography.caption,
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  demoChipTextActive: {
    color: Colors.primaryDark,
    fontWeight: '700',
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxxl,
  },
  verdictCard: {
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    borderWidth: 1,
    marginBottom: Spacing.lg,
    ...Shadows.md,
  },
  verdictCardDontBuy: {
    backgroundColor: '#FFF8F4',
    borderColor: 'rgba(217, 119, 69, 0.3)',
  },
  verdictCardBuy: {
    backgroundColor: '#F3FAF6',
    borderColor: 'rgba(76, 140, 104, 0.3)',
  },
  verdictTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  verdictBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  verdictBadgeDontBuy: {},
  verdictBadgeBuy: {},
  verdictTitle: {
    ...Typography.subheading,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  whyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: Colors.surface,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BorderRadius.round,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  whyBtnText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  productName: {
    ...Typography.heading1,
    color: Colors.textPrimary,
    marginVertical: 4,
  },
  verdictReason: {
    ...Typography.bodyMedium,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginTop: 4,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  metricCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  metricLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  metricValue: {
    ...Typography.bodyMedium,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 3,
  },
  actionButtons: {
    gap: Spacing.xs,
  },
});
