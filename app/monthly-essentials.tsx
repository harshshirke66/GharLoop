import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Modal, 
  TextInput 
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Plus, 
  Calendar, 
  RefreshCw, 
  Sparkles, 
  ShoppingCart, 
  CheckCircle2 
} from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../src/theme';
import { useHousehold } from '../src/context/HouseholdContext';
import { Header } from '../src/components/Header';
import { MonthlyEssentialRow } from '../src/components/MonthlyEssentialRow';
import { Button } from '../src/components/Button';
import { Card } from '../src/components/Card';
import { ItemCategory } from '../src/types';

export default function MonthlyEssentialsScreen() {
  const router = useRouter();
  const { monthlyEssentials, addShoppingItem, showToast } = useHousehold();

  const [addModalVisible, setAddModalVisible] = useState(false);
  const [newItemName, setNewItemName] = useState('');
  const [newItemQty, setNewItemQty] = useState('');
  const [newItemInterval, setNewItemInterval] = useState('30');

  const activeCount = monthlyEssentials.filter((m) => !m.isPaused).length;
  const overdueCount = monthlyEssentials.filter((m) => !m.isPaused && m.dueInDays <= 0).length;

  const handleAddAllDue = () => {
    monthlyEssentials
      .filter((m) => !m.isPaused && m.dueInDays <= 7)
      .forEach((item) => {
        addShoppingItem({
          name: item.name,
          brand: item.brand,
          category: item.category,
          quantity: 1,
          displayQuantity: item.quantity,
          store: 'D-Mart',
          priceEst: item.priceEst,
          priority: 'MONTHLY_ESSENTIALS',
        });
      });
    showToast('Added all due monthly items to D-Mart shopping list.');
    router.push('/(tabs)/shopping');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Header
        title="Monthly Essentials"
        subtitle="Recurring Household Cycles"
        showBack={true}
        rightElement={
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => setAddModalVisible(true)}
          >
            <Plus size={18} color={Colors.primary} />
          </TouchableOpacity>
        }
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Banner summary */}
        <View style={styles.banner}>
          <View style={styles.bannerBadge}>
            <RefreshCw size={14} color={Colors.primary} />
            <Text style={styles.bannerBadgeText}>Household Grocery Cycle</Text>
          </View>
          <Text style={styles.bannerTitle}>
            {activeCount} recurring items tracked automatically
          </Text>
          <Text style={styles.bannerSubtitle}>
            GharLoop learns how often your family consumes staples and queues restocks right before you run out.
          </Text>

          {overdueCount > 0 && (
            <View style={styles.overdueAlert}>
              <Text style={styles.overdueAlertText}>
                ⚠️ {overdueCount} items are due for this month's restock (Detergent & Sugar).
              </Text>
            </View>
          )}

          <Button
            title="Add All Due Items to D-Mart List"
            onPress={handleAddAllDue}
            variant="primary"
            size="md"
            icon={<ShoppingCart size={16} color="#FFFFFF" />}
            style={{ marginTop: Spacing.md }}
          />
        </View>

        {/* List of Recurring Items */}
        <View style={styles.listSection}>
          <Text style={styles.sectionHeading}>RECURRING ESSENTIALS</Text>
          {monthlyEssentials.map((item) => (
            <MonthlyEssentialRow key={item.id} item={item} />
          ))}
        </View>
      </ScrollView>

      {/* Add Recurring Item Modal */}
      <Modal visible={addModalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Add Recurring Essential</Text>
            <Text style={styles.modalSub}>Track automatic replenishment cycle</Text>

            <TextInput
              style={styles.input}
              placeholder="Item name (e.g. Tata Salt, Almonds)"
              placeholderTextColor={Colors.textMuted}
              value={newItemName}
              onChangeText={setNewItemName}
            />

            <TextInput
              style={styles.input}
              placeholder="Default quantity (e.g. 1 kg, 2 packets)"
              placeholderTextColor={Colors.textMuted}
              value={newItemQty}
              onChangeText={setNewItemQty}
            />

            <TextInput
              style={styles.input}
              placeholder="Cycle interval in days (e.g. 30)"
              placeholderTextColor={Colors.textMuted}
              keyboardType="number-pad"
              value={newItemInterval}
              onChangeText={setNewItemInterval}
            />

            <View style={styles.modalActions}>
              <Button
                title="Cancel"
                onPress={() => setAddModalVisible(false)}
                variant="outline"
                size="md"
                style={{ flex: 1 }}
              />
              <Button
                title="Add Schedule"
                onPress={() => {
                  showToast(`Added ${newItemName || 'item'} to recurring schedule.`);
                  setAddModalVisible(false);
                  setNewItemName('');
                  setNewItemQty('');
                }}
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
  addBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  banner: {
    backgroundColor: Colors.primarySoft,
    padding: Spacing.lg,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(49, 92, 76, 0.15)',
  },
  bannerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  bannerBadgeText: {
    ...Typography.caption,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  bannerTitle: {
    ...Typography.heading2,
    color: Colors.primaryDark,
  },
  bannerSubtitle: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginTop: 4,
    lineHeight: 18,
  },
  overdueAlert: {
    backgroundColor: Colors.warningSoft,
    padding: Spacing.sm,
    borderRadius: BorderRadius.sm,
    marginTop: Spacing.sm,
  },
  overdueAlertText: {
    ...Typography.caption,
    color: '#B45309',
    fontWeight: '600',
  },
  listSection: {
    gap: Spacing.xs,
  },
  sectionHeading: {
    ...Typography.labelBold,
    color: Colors.textSecondary,
    letterSpacing: 0.5,
    marginBottom: Spacing.xs,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  modalCard: {
    width: '100%',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    ...Shadows.lg,
  },
  modalTitle: {
    ...Typography.heading2,
    color: Colors.textPrimary,
  },
  modalSub: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  input: {
    backgroundColor: Colors.surfaceAlt,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    borderWidth: 1,
    borderColor: Colors.border,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
    ...Typography.bodyMedium,
  },
  modalActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
});
