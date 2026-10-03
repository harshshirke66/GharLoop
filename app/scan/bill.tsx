import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  FlatList 
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Check, 
  Sparkles, 
  Receipt, 
  ArrowRight, 
  Calendar, 
  PlusCircle, 
  CheckCircle2 
} from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../../src/theme';
import { useHousehold } from '../../src/context/HouseholdContext';
import { Header } from '../../src/components/Header';
import { CameraScanFrame } from '../../src/components/CameraScanFrame';
import { AIThinkingOverlay } from '../../src/components/AIThinkingOverlay';
import { Card } from '../../src/components/Card';
import { Button } from '../../src/components/Button';
import { MOCK_BILL_PARSED_ITEMS } from '../../src/data/mockData';

export default function BillScanScreen() {
  const router = useRouter();
  const { addBillItemsToInventory } = useHousehold();

  const [step, setStep] = useState<'camera' | 'analyzing' | 'result'>('camera');
  const [selectedItems, setSelectedItems] = useState<string[]>(
    MOCK_BILL_PARSED_ITEMS.map((i) => i.id)
  );

  const handleCapture = () => {
    setStep('analyzing');
  };

  const handleAnalysisComplete = () => {
    setStep('result');
  };

  const toggleItem = (id: string) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter((i) => i !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const handleAddInventory = () => {
    const itemsToAdd = MOCK_BILL_PARSED_ITEMS.filter((i) => selectedItems.includes(i.id));
    addBillItemsToInventory(itemsToAdd);
    router.replace('/scan/expiry');
  };

  if (step === 'camera') {
    return (
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <Header title="Scan Grocery Bill" showBack={true} showNotif={false} />
        <CameraScanFrame
          instructionText="Align receipt inside the frame"
          subText="D-Mart, supermarket, or local kirana bills supported"
          aspectRatio={1.4}
          actionButtonTitle="Capture & Read Bill"
          onCapture={handleCapture}
          onGallerySelect={handleCapture}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <AIThinkingOverlay
        visible={step === 'analyzing'}
        steps={[
          'Reading receipt OCR text & line items...',
          'Classifying 14 Indian groceries & quantities...',
          'Matching with household pantry & expiry estimates...',
          'Organizing into household memory categories...',
        ]}
        durationMs={2400}
        onComplete={handleAnalysisComplete}
      />

      <Header title="Bill Scan Results" showBack={true} showNotif={false} />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Success Header Summary */}
        <View style={styles.summaryCard}>
          <View style={styles.aiMessageRow}>
            <Sparkles size={18} color={Colors.primary} />
            <Text style={styles.aiMessageTitle}>AI Bill Parser</Text>
          </View>
          <Text style={styles.summaryCount}>
            {MOCK_BILL_PARSED_ITEMS.length} items found on D-Mart receipt
          </Text>
          <Text style={styles.summaryDesc}>
            I've identified the groceries and pre-grouped them into your household inventory. Review and confirm below.
          </Text>
        </View>

        {/* Parsed Items List */}
        <View style={styles.itemsListContainer}>
          <View style={styles.listHeaderRow}>
            <Text style={styles.listHeaderTitle}>Detected Groceries ({selectedItems.length} selected)</Text>
            <TouchableOpacity
              onPress={() =>
                setSelectedItems(
                  selectedItems.length === MOCK_BILL_PARSED_ITEMS.length
                    ? []
                    : MOCK_BILL_PARSED_ITEMS.map((i) => i.id)
                )
              }
            >
              <Text style={styles.selectAllText}>
                {selectedItems.length === MOCK_BILL_PARSED_ITEMS.length ? 'Deselect All' : 'Select All'}
              </Text>
            </TouchableOpacity>
          </View>

          {MOCK_BILL_PARSED_ITEMS.map((item) => {
            const isSelected = selectedItems.includes(item.id);
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.itemRow, isSelected && styles.itemRowSelected]}
                onPress={() => toggleItem(item.id)}
                activeOpacity={0.7}
              >
                <View style={[styles.checkCircle, isSelected && styles.checkCircleActive]}>
                  {isSelected && <Check size={12} color="#FFFFFF" strokeWidth={3} />}
                </View>

                <View style={styles.itemEmoji}>
                  <Text style={{ fontSize: 20 }}>{item.emoji}</Text>
                </View>

                <View style={styles.itemDetails}>
                  <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
                  <Text style={styles.itemMeta}>
                    Qty: {item.quantity} • {item.category}
                  </Text>
                </View>

                <Text style={styles.itemPrice}>₹{item.price}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Bottom Sticky Action Area */}
      <View style={styles.bottomBar}>
        <Button
          title={`Add ${selectedItems.length} Items to Inventory`}
          onPress={handleAddInventory}
          variant="primary"
          size="lg"
          fullWidth
          icon={<PlusCircle size={18} color="#FFFFFF" />}
        />
        <TouchableOpacity
          style={styles.secondaryWizardLink}
          onPress={handleAddInventory}
        >
          <Calendar size={14} color={Colors.primary} />
          <Text style={styles.secondaryWizardText}>
            Add & Launch 2-Step Expiry Wizard →
          </Text>
        </TouchableOpacity>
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
  summaryCard: {
    backgroundColor: Colors.primarySoft,
    padding: Spacing.lg,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(49, 92, 76, 0.15)',
  },
  aiMessageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  aiMessageTitle: {
    ...Typography.caption,
    fontWeight: '700',
    color: Colors.primary,
    letterSpacing: 0.3,
  },
  summaryCount: {
    ...Typography.heading2,
    color: Colors.primaryDark,
  },
  summaryDesc: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginTop: 4,
    lineHeight: 18,
  },
  itemsListContainer: {
    marginTop: Spacing.xs,
  },
  listHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  listHeaderTitle: {
    ...Typography.labelBold,
    color: Colors.textPrimary,
  },
  selectAllText: {
    ...Typography.caption,
    fontWeight: '600',
    color: Colors.primary,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.xs + 2,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  itemRowSelected: {
    borderColor: 'rgba(49, 92, 76, 0.3)',
    backgroundColor: '#FAFDFB',
  },
  checkCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  checkCircleActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  itemEmoji: {
    marginRight: Spacing.md,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    ...Typography.subheading,
    color: Colors.textPrimary,
  },
  itemMeta: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  itemPrice: {
    ...Typography.subheading,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  bottomBar: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    ...Shadows.md,
  },
  secondaryWizardLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: Spacing.sm,
    paddingVertical: 4,
  },
  secondaryWizardText: {
    ...Typography.caption,
    fontWeight: '700',
    color: Colors.primary,
  },
});
