import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  Modal 
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Clock, 
  Calendar, 
  Trash2, 
  Edit3, 
  ShoppingCart, 
  CheckCircle2, 
  Brain, 
  AlertTriangle,
  Plus,
  Minus,
  Sparkles
} from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../../src/theme';
import { useHousehold } from '../../src/context/HouseholdContext';
import { Header } from '../../src/components/Header';
import { StatusBadge } from '../../src/components/StatusBadge';
import { Card } from '../../src/components/Card';
import { Button } from '../../src/components/Button';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { 
    inventory, 
    markInventoryItemFinished, 
    updateInventoryQuantity, 
    deleteInventoryItem, 
    addShoppingItem 
  } = useHousehold();

  const item = inventory.find((i) => i.id === id);

  const [editModalVisible, setEditModalVisible] = useState(false);
  const [qty, setQty] = useState(item?.quantity || 1);

  if (!item) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Header showBack={true} title="Product Detail" />
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>Item not found in household inventory.</Text>
          <Button title="Go to Inventory" onPress={() => router.replace('/inventory')} />
        </View>
      </SafeAreaView>
    );
  }

  const isFinished = item.isFinished || item.quantity === 0;

  const handleFinish = () => {
    markInventoryItemFinished(item.id);
  };

  const handleDelete = () => {
    deleteInventoryItem(item.id);
    router.back();
  };

  const handleAddShopping = () => {
    addShoppingItem({
      name: item.name,
      brand: item.brand,
      category: item.category,
      quantity: 1,
      displayQuantity: `1 ${item.unit}`,
      store: 'D-Mart',
      priceEst: 85,
      priority: 'MUST_BUY',
    });
  };

  const handleSaveQty = () => {
    updateInventoryQuantity(item.id, qty, `${qty} ${item.unit}`);
    setEditModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Header
        title={item.name}
        subtitle={`${item.brand} • ${item.category}`}
        showBack={true}
        rightElement={
          <TouchableOpacity onPress={handleDelete} style={styles.deleteBtn}>
            <Trash2 size={18} color={Colors.danger} />
          </TouchableOpacity>
        }
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Product Visual Banner */}
        <Card variant="elevated" style={styles.heroCard}>
          <View style={styles.heroTop}>
            <View style={styles.emojiCircle}>
              <Text style={styles.emoji}>{item.emoji}</Text>
            </View>
            <View style={styles.statusCol}>
              <StatusBadge status={item.status} />
              <Text style={styles.qtyText}>{item.displayQuantity}</Text>
            </View>
          </View>

          <Text style={styles.productName}>{item.name}</Text>
          <Text style={styles.brandCategory}>
            Brand: {item.brand} • Category: {item.category}
          </Text>

          {/* Progress Bar of Stock Remaining */}
          <View style={styles.progressSection}>
            <View style={styles.progressLabels}>
              <Text style={styles.progressLabelText}>Remaining Stock</Text>
              <Text style={styles.progressPercentText}>{item.remainingPercent}%</Text>
            </View>
            <View style={styles.progressBarBg}>
              <View
                style={[
                  styles.progressBarFill,
                  {
                    width: `${item.remainingPercent}%`,
                    backgroundColor: isFinished
                      ? Colors.textMuted
                      : item.remainingPercent < 30
                      ? Colors.warning
                      : Colors.primary,
                  },
                ]}
              />
            </View>
          </View>
        </Card>

        {/* HOUSEHOLD MEMORY SECTION */}
        <View style={styles.section}>
          <View style={styles.memoryHeaderRow}>
            <Brain size={18} color={Colors.primary} />
            <Text style={styles.memoryHeaderTitle}>HOUSEHOLD MEMORY</Text>
          </View>

          <Card variant="accent" style={styles.memoryCard}>
            <View style={styles.memoryGrid}>
              <View style={styles.memoryItem}>
                <Clock size={16} color={Colors.primary} />
                <Text style={styles.memoryLabel}>Purchased</Text>
                <Text style={styles.memoryValue}>{item.purchaseDateFormatted}</Text>
              </View>

              <View style={styles.memoryItem}>
                <Calendar size={16} color={Colors.primary} />
                <Text style={styles.memoryLabel}>Expiry</Text>
                <Text style={[styles.memoryValue, item.status === 'USE_SOON' && { color: Colors.danger }]}>
                  {item.expiryFormatted}
                </Text>
              </View>

              <View style={styles.memoryItem}>
                <Sparkles size={16} color={Colors.attention} />
                <Text style={styles.memoryLabel}>Typical Duration</Text>
                <Text style={styles.memoryValue}>Lasts ~{item.typicalDurationDays} days</Text>
              </View>

              <View style={styles.memoryItem}>
                <AlertTriangle size={16} color={Colors.warning} />
                <Text style={styles.memoryLabel}>Predicted Depletion</Text>
                <Text style={styles.memoryValue}>
                  {isFinished ? 'Finished' : `Likely out in ${item.predictedRunOutDays}d`}
                </Text>
              </View>
            </View>

            {item.notes && (
              <View style={styles.notesBox}>
                <Text style={styles.notesLabel}>Household Notes:</Text>
                <Text style={styles.notesText}>{item.notes}</Text>
              </View>
            )}
          </Card>
        </View>

        {/* Primary Action Buttons */}
        <View style={styles.actionsSection}>
          {!isFinished ? (
            <Button
              title="Mark as Finished (Consumed)"
              onPress={handleFinish}
              variant="danger"
              size="lg"
              fullWidth
              icon={<CheckCircle2 size={20} color="#FFFFFF" />}
            />
          ) : (
            <View style={styles.finishedBanner}>
              <CheckCircle2 size={18} color={Colors.success} />
              <Text style={styles.finishedBannerText}>Marked as finished & queued to shopping list</Text>
            </View>
          )}

          <Button
            title="Add to Shopping List"
            onPress={handleAddShopping}
            variant="secondary"
            size="md"
            fullWidth
            icon={<ShoppingCart size={18} color={Colors.primary} />}
            style={{ marginTop: Spacing.sm }}
          />

          <Button
            title="Edit Quantity & Expiry"
            onPress={() => {
              setQty(item.quantity);
              setEditModalVisible(true);
            }}
            variant="outline"
            size="md"
            fullWidth
            icon={<Edit3 size={16} color={Colors.textPrimary} />}
            style={{ marginTop: Spacing.sm }}
          />
        </View>
      </ScrollView>

      {/* Edit Modal */}
      <Modal visible={editModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Update Quantity</Text>
            <Text style={styles.modalSub}>{item.name}</Text>

            <View style={styles.qtyCounterRow}>
              <TouchableOpacity
                style={styles.counterBtn}
                onPress={() => setQty(Math.max(0, qty - 1))}
              >
                <Minus size={20} color={Colors.textPrimary} />
              </TouchableOpacity>
              <Text style={styles.counterQtyText}>
                {qty} {item.unit}
              </Text>
              <TouchableOpacity
                style={styles.counterBtn}
                onPress={() => setQty(qty + 1)}
              >
                <Plus size={20} color={Colors.textPrimary} />
              </TouchableOpacity>
            </View>

            <View style={styles.modalActions}>
              <Button
                title="Cancel"
                onPress={() => setEditModalVisible(false)}
                variant="outline"
                size="md"
                style={{ flex: 1 }}
              />
              <Button
                title="Save Changes"
                onPress={handleSaveQty}
                variant="primary"
                size="md"
                style={{ flex: 1 }}
              />
            </View>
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
  },
  contentContainer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.xxxl,
  },
  notFound: {
    padding: Spacing.xl,
    alignItems: 'center',
  },
  notFoundText: {
    ...Typography.bodyMedium,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  deleteBtn: {
    padding: Spacing.xs,
    borderRadius: BorderRadius.round,
    backgroundColor: Colors.dangerSoft,
  },
  heroCard: {
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  emojiCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.surfaceAlt,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 32,
  },
  statusCol: {
    alignItems: 'flex-end',
  },
  qtyText: {
    ...Typography.subheading,
    color: Colors.textPrimary,
    fontWeight: '700',
    marginTop: 4,
  },
  productName: {
    ...Typography.heading1,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  brandCategory: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  progressSection: {
    marginTop: Spacing.xs,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  progressLabelText: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  progressPercentText: {
    ...Typography.caption,
    fontWeight: '700',
    color: Colors.primary,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: Colors.surfaceAlt,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  memoryHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: Spacing.xs + 2,
  },
  memoryHeaderTitle: {
    ...Typography.labelBold,
    color: Colors.primary,
    letterSpacing: 0.6,
  },
  memoryCard: {
    padding: Spacing.md,
  },
  memoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  memoryItem: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: Colors.surface,
    padding: Spacing.sm + 2,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: 'rgba(49, 92, 76, 0.1)',
  },
  memoryLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  memoryValue: {
    ...Typography.bodySmall,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 2,
  },
  notesBox: {
    marginTop: Spacing.md,
    padding: Spacing.sm,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.sm,
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary,
  },
  notesLabel: {
    ...Typography.caption,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  notesText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  actionsSection: {
    gap: Spacing.xs,
  },
  finishedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.successSoft,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    gap: Spacing.sm,
    justifyContent: 'center',
  },
  finishedBannerText: {
    ...Typography.bodySmall,
    fontWeight: '600',
    color: Colors.success,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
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
  modalTitle: {
    ...Typography.heading2,
    color: Colors.textPrimary,
  },
  modalSub: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginBottom: Spacing.lg,
  },
  qtyCounterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
    marginVertical: Spacing.md,
  },
  counterBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surfaceAlt,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  counterQtyText: {
    ...Typography.heading1,
    color: Colors.textPrimary,
    minWidth: 80,
    textAlign: 'center',
  },
  modalActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.lg,
    width: '100%',
  },
});
