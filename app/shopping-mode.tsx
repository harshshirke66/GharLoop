import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Dimensions, 
  Modal 
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Check, 
  X, 
  Scan, 
  Zap, 
  ShoppingBag, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2,
  AlertCircle
} from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../src/theme';
import { useHousehold } from '../src/context/HouseholdContext';
import { Header } from '../src/components/Header';
import { Button } from '../src/components/Button';
import { Card } from '../src/components/Card';

export default function ShoppingModeScreen() {
  const router = useRouter();
  const { shoppingList, toggleShoppingItemBought, selectedStore } = useHousehold();

  const storeName = selectedStore === 'All' ? 'D-Mart' : selectedStore;
  const storeItems = shoppingList.filter((s) => {
    if (selectedStore === 'All') return true;
    return s.store === selectedStore;
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [boughtIds, setBoughtIds] = useState<string[]>(
    storeItems.filter((i) => i.isBought).map((i) => i.id)
  );
  const [completedModalVisible, setCompletedModalVisible] = useState(false);

  const activeItems = storeItems.filter((i) => i.priority !== 'DONT_BUY');
  const currentItem = activeItems[currentIndex] || activeItems[0];
  const totalCount = activeItems.length;
  const completedCount = boughtIds.length;
  const progressPercent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
  const estimatedTotal = activeItems.reduce((acc, curr) => acc + curr.priceEst, 0);

  const handleBought = () => {
    if (!currentItem) return;

    if (!boughtIds.includes(currentItem.id)) {
      setBoughtIds([...boughtIds, currentItem.id]);
      toggleShoppingItemBought(currentItem.id);
    }

    if (currentIndex < activeItems.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCompletedModalVisible(true);
    }
  };

  const handleSkip = () => {
    if (currentIndex < activeItems.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCompletedModalVisible(true);
    }
  };

  const handleFinishTrip = () => {
    setCompletedModalVisible(false);
    router.replace('/(tabs)/shopping');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Header
        title={`${storeName} Shopping Mode`}
        subtitle="In-Store Walkthrough"
        showBack={true}
        onBack={() => router.back()}
        showNotif={false}
        rightElement={
          <TouchableOpacity
            style={styles.scanBarcodeBtn}
            onPress={() => router.push('/scan/buy-check')}
          >
            <Scan size={18} color={Colors.primary} />
          </TouchableOpacity>
        }
      />

      <View style={styles.container}>
        {/* Top Progress Bar */}
        <View style={styles.progressContainer}>
          <View style={styles.progressTextRow}>
            <Text style={styles.progressTitle}>
              Item {Math.min(currentIndex + 1, totalCount)} of {totalCount}
            </Text>
            <Text style={styles.progressCount}>
              {completedCount} purchased ({Math.round(progressPercent)}%)
            </Text>
          </View>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${progressPercent}%` },
              ]}
            />
          </View>
        </View>

        {/* Large Focused Current Item Hero Card */}
        {currentItem ? (
          <View style={styles.heroCardContainer}>
            <Card variant="elevated" style={styles.heroCard}>
              <View style={styles.heroCardHeader}>
                <View style={styles.priorityBadge}>
                  <Text style={styles.priorityBadgeText}>
                    {currentItem.priority.replace('_', ' ')}
                  </Text>
                </View>
                <Text style={styles.priceEstimate}>Est. ₹{currentItem.priceEst}</Text>
              </View>

              <View style={styles.itemCenter}>
                <View style={styles.itemEmojiCircle}>
                  <Text style={{ fontSize: 44 }}>
                    {currentItem.category === 'Dairy'
                      ? '🥛'
                      : currentItem.category === 'Cleaning'
                      ? '🧼'
                      : currentItem.category === 'Snacks'
                      ? '🍪'
                      : currentItem.category === 'Beverages'
                      ? '🫖'
                      : '🛒'}
                  </Text>
                </View>
                <Text style={styles.itemName}>{currentItem.name}</Text>
                <Text style={styles.itemBrand}>
                  {currentItem.brand || 'Household Staple'}
                </Text>
                <View style={styles.quantityPill}>
                  <Text style={styles.quantityPillText}>
                    Quantity: {currentItem.displayQuantity}
                  </Text>
                </View>

                {currentItem.requestedBy && (
                  <View style={styles.requestedBox}>
                    <Text style={styles.requestedBoxText}>
                      👩 Requested by {currentItem.requestedBy}
                    </Text>
                  </View>
                )}

                {currentItem.stockRemainingText && (
                  <Text style={styles.stockContextText}>
                    Home status: {currentItem.stockRemainingText}
                  </Text>
                )}
              </View>

              {/* Action Buttons */}
              <View style={styles.itemActions}>
                <Button
                  title="Bought & Put in Cart"
                  onPress={handleBought}
                  variant="primary"
                  size="lg"
                  fullWidth
                  icon={<Check size={20} color="#FFFFFF" strokeWidth={3} />}
                />

                <View style={styles.secondaryActionsRow}>
                  <Button
                    title="Skip Item"
                    onPress={handleSkip}
                    variant="outline"
                    size="md"
                    style={{ flex: 1 }}
                  />
                  <Button
                    title="Verify Barcode"
                    onPress={() => router.push('/scan/buy-check')}
                    variant="secondary"
                    size="md"
                    icon={<Scan size={16} color={Colors.primary} />}
                    style={{ flex: 1 }}
                  />
                </View>
              </View>
            </Card>
          </View>
        ) : (
          <View style={styles.allDoneBox}>
            <CheckCircle2 size={64} color={Colors.success} />
            <Text style={styles.allDoneTitle}>All store items completed!</Text>
            <Button
              title="Finish Shopping Trip"
              onPress={handleFinishTrip}
              variant="primary"
              size="lg"
              style={{ marginTop: Spacing.lg }}
            />
          </View>
        )}

        {/* Bottom Cart & Bill Summary */}
        <View style={styles.bottomSummary}>
          <View style={styles.bottomSummaryLeft}>
            <ShoppingBag size={18} color={Colors.primary} />
            <Text style={styles.bottomSummaryCount}>
              {completedCount} / {totalCount} Items Bought
            </Text>
          </View>
          <Text style={styles.bottomSummaryPrice}>
            Total: ~₹{estimatedTotal}
          </Text>
        </View>
      </View>

      {/* Completion Modal */}
      <Modal visible={completedModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.celebrationCircle}>
              <Sparkles size={36} color={Colors.primary} />
            </View>
            <Text style={styles.modalTitle}>Shopping Trip Completed! 🎉</Text>
            <Text style={styles.modalSubtitle}>
              GharLoop has updated your household inventory with all purchased items and recorded the transaction in household memory.
            </Text>

            <View style={styles.summaryBreakdown}>
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Store Visited</Text>
                <Text style={styles.breakdownVal}>{storeName}</Text>
              </View>
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Items Purchased</Text>
                <Text style={styles.breakdownVal}>{completedCount} groceries</Text>
              </View>
              <View style={styles.breakdownRow}>
                <Text style={styles.breakdownLabel}>Estimated Total</Text>
                <Text style={styles.breakdownVal}>₹{estimatedTotal}</Text>
              </View>
            </View>

            <Button
              title="Return to Household Home"
              onPress={handleFinishTrip}
              variant="primary"
              size="lg"
              fullWidth
            />
          </View>
        </View>
      </Modal>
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
    justifyContent: 'space-between',
  },
  scanBarcodeBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressContainer: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xs,
  },
  progressTextRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  progressTitle: {
    ...Typography.subheading,
    color: Colors.textPrimary,
  },
  progressCount: {
    ...Typography.caption,
    fontWeight: '700',
    color: Colors.primary,
  },
  progressTrack: {
    height: 6,
    backgroundColor: Colors.borderLight,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },
  heroCardContainer: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    justifyContent: 'center',
  },
  heroCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.xl,
    ...Shadows.lg,
  },
  heroCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priorityBadge: {
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: BorderRadius.round,
  },
  priorityBadgeText: {
    ...Typography.caption,
    fontWeight: '800',
    color: Colors.primaryDark,
    fontSize: 10,
  },
  priceEstimate: {
    ...Typography.subheading,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  itemCenter: {
    alignItems: 'center',
    marginVertical: Spacing.lg,
  },
  itemEmojiCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: Colors.surfaceAlt,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  itemName: {
    ...Typography.heading1,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  itemBrand: {
    ...Typography.bodyMedium,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  quantityPill: {
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: BorderRadius.round,
    marginTop: Spacing.md,
  },
  quantityPillText: {
    ...Typography.subheading,
    color: Colors.primaryDark,
    fontWeight: '700',
  },
  requestedBox: {
    backgroundColor: '#FDF2F8',
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: BorderRadius.round,
    marginTop: Spacing.sm,
  },
  requestedBoxText: {
    ...Typography.caption,
    color: '#BE185D',
    fontWeight: '600',
  },
  stockContextText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: Spacing.sm,
  },
  itemActions: {
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  secondaryActionsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  allDoneBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  allDoneTitle: {
    ...Typography.heading1,
    color: Colors.textPrimary,
    marginTop: Spacing.md,
  },
  bottomSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    ...Shadows.md,
  },
  bottomSummaryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  bottomSummaryCount: {
    ...Typography.bodySmall,
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  bottomSummaryPrice: {
    ...Typography.subheading,
    color: Colors.primary,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  modalCard: {
    width: '100%',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    ...Shadows.lg,
  },
  celebrationCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  modalTitle: {
    ...Typography.heading1,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  modalSubtitle: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: Spacing.xs,
    lineHeight: 18,
  },
  summaryBreakdown: {
    width: '100%',
    backgroundColor: Colors.surfaceAlt,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginVertical: Spacing.lg,
    gap: Spacing.xs,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  breakdownLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  breakdownVal: {
    ...Typography.caption,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
});
