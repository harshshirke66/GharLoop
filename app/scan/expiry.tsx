import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Dimensions 
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Calendar, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  SkipForward, 
  Scan,
  Check
} from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../../src/theme';
import { useHousehold } from '../../src/context/HouseholdContext';
import { Header } from '../../src/components/Header';
import { CameraScanFrame } from '../../src/components/CameraScanFrame';
import { Button } from '../../src/components/Button';
import { Card } from '../../src/components/Card';

const EXPIRY_ITEMS_QUEUE = [
  {
    id: 'item-1',
    name: 'Amul Processed Cheese Block',
    brand: 'Amul',
    emoji: '🧀',
    detectedDate: '21 Aug 2026',
    detectedFormatted: 'Expires tomorrow',
    shelfLifeDays: 7,
  },
  {
    id: 'item-2',
    name: 'Amul Taaza Toned Milk',
    brand: 'Amul',
    emoji: '🥛',
    detectedDate: '23 Aug 2026',
    detectedFormatted: 'Expires in 3 days',
    shelfLifeDays: 4,
  },
  {
    id: 'item-3',
    name: 'Britannia Whole Wheat Bread',
    brand: 'Britannia',
    emoji: '🍞',
    detectedDate: '22 Aug 2026',
    detectedFormatted: 'Expires in 2 days',
    shelfLifeDays: 4,
  },
];

export default function ExpiryScanScreen() {
  const router = useRouter();
  const { updateInventoryExpiry, showToast } = useHousehold();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isScanned, setIsScanned] = useState(false);
  const [completedItems, setCompletedItems] = useState<string[]>([]);

  const currentItem = EXPIRY_ITEMS_QUEUE[currentIndex];
  const isLast = currentIndex === EXPIRY_ITEMS_QUEUE.length - 1;

  const handleCapture = () => {
    setIsScanned(true);
  };

  const handleConfirm = () => {
    if (currentItem) {
      setCompletedItems([...completedItems, currentItem.id]);
      updateInventoryExpiry(
        currentItem.id,
        currentItem.detectedDate,
        currentItem.detectedFormatted
      );
    }

    if (!isLast) {
      setCurrentIndex(currentIndex + 1);
      setIsScanned(false);
    } else {
      showToast('All expiry dates saved to household memory.');
      router.replace('/inventory');
    }
  };

  const handleSkip = () => {
    if (!isLast) {
      setCurrentIndex(currentIndex + 1);
      setIsScanned(false);
    } else {
      router.replace('/inventory');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Header
        title="Expiry Date Scanner"
        subtitle={`Item ${currentIndex + 1} of ${EXPIRY_ITEMS_QUEUE.length}`}
        showBack={true}
        showNotif={false}
      />

      {/* Product Highlight Bar */}
      <View style={styles.productBar}>
        <View style={styles.productLeft}>
          <Text style={{ fontSize: 24 }}>{currentItem.emoji}</Text>
          <View style={{ marginLeft: Spacing.sm }}>
            <Text style={styles.productBarName}>{currentItem.name}</Text>
            <Text style={styles.productBarBrand}>{currentItem.brand} • Looking for "Best Before / Expiry"</Text>
          </View>
        </View>

        <View style={styles.stepBadge}>
          <Text style={styles.stepBadgeText}>
            {currentIndex + 1}/{EXPIRY_ITEMS_QUEUE.length}
          </Text>
        </View>
      </View>

      {/* Camera View */}
      <View style={styles.cameraWrapper}>
        <CameraScanFrame
          instructionText={`Point camera at ${currentItem.name}'s expiry stamp`}
          subText='Look for "USE BY" or "EXP DD/MM/YY" date code'
          aspectRatio={1.1}
          actionButtonTitle="Read Expiry Date"
          onCapture={handleCapture}
        />
      </View>

      {/* Scanned Result Bottom Card */}
      {isScanned ? (
        <View style={styles.resultCard}>
          <View style={styles.resultTop}>
            <View style={styles.aiTag}>
              <Sparkles size={14} color={Colors.primary} />
              <Text style={styles.aiTagText}>Expiry Detected with 99% Confidence</Text>
            </View>
            <Text style={styles.detectedDate}>{currentItem.detectedDate}</Text>
            <Text style={styles.detectedRelative}>
              ({currentItem.detectedFormatted})
            </Text>
          </View>

          <View style={styles.buttonGroup}>
            <Button
              title={isLast ? 'Save & Finish' : 'Confirm & Next Item'}
              onPress={handleConfirm}
              variant="primary"
              size="lg"
              fullWidth
              icon={<Check size={18} color="#FFFFFF" strokeWidth={3} />}
            />
            <TouchableOpacity onPress={handleSkip} style={styles.skipBtn}>
              <Text style={styles.skipBtnText}>Skip this item</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.instructionFooter}>
          <TouchableOpacity onPress={handleSkip} style={styles.skipLink}>
            <SkipForward size={14} color={Colors.textSecondary} />
            <Text style={styles.skipLinkText}>Skip this item</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#121815',
  },
  productBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  productLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  productBarName: {
    ...Typography.subheading,
    color: Colors.textPrimary,
  },
  productBarBrand: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  stepBadge: {
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: BorderRadius.round,
  },
  stepBadgeText: {
    ...Typography.caption,
    fontWeight: '700',
    color: Colors.primary,
  },
  cameraWrapper: {
    flex: 1,
  },
  resultCard: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    padding: Spacing.xl,
    ...Shadows.lg,
  },
  resultTop: {
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  aiTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: BorderRadius.round,
    marginBottom: Spacing.xs,
  },
  aiTagText: {
    ...Typography.caption,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  detectedDate: {
    ...Typography.displayLarge,
    color: Colors.textPrimary,
    marginTop: 4,
  },
  detectedRelative: {
    ...Typography.bodyMedium,
    color: Colors.danger,
    fontWeight: '600',
    marginTop: 2,
  },
  buttonGroup: {
    gap: Spacing.xs,
    width: '100%',
  },
  skipBtn: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  skipBtnText: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  instructionFooter: {
    backgroundColor: Colors.surface,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  skipLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  skipLinkText: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
});
