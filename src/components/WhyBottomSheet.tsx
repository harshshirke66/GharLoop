import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ScrollView } from 'react-native';
import { Sparkles, X, CheckCircle, Info, Brain } from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../theme';
import { Button } from './Button';

interface WhyBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  itemTitle: string;
  reasons: string[];
  predictionText?: string;
  sourceDataPoints?: { label: string; value: string }[];
}

export const WhyBottomSheet: React.FC<WhyBottomSheetProps> = ({
  visible,
  onClose,
  title,
  itemTitle,
  reasons,
  predictionText,
  sourceDataPoints,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.backdrop} activeOpacity={1} onPress={onClose} />
        
        <View style={styles.sheet}>
          <View style={styles.handle} />

          <View style={styles.header}>
            <View style={styles.headerTitleRow}>
              <View style={styles.iconCircle}>
                <Brain size={20} color={Colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.sheetTitle}>Why am I seeing this?</Text>
                <Text style={styles.itemTitle}>{itemTitle}</Text>
              </View>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>{title}</Text>
              {predictionText && (
                <Text style={styles.predictionText}>{predictionText}</Text>
              )}
            </View>

            <Text style={styles.sectionLabel}>AI Household Logic</Text>
            <View style={styles.reasonsList}>
              {reasons.map((reason, index) => (
                <View key={index} style={styles.reasonRow}>
                  <View style={styles.bulletDot} />
                  <Text style={styles.reasonText}>{reason}</Text>
                </View>
              ))}
            </View>

            {sourceDataPoints && sourceDataPoints.length > 0 && (
              <>
                <Text style={styles.sectionLabel}>Observed Data Points</Text>
                <View style={styles.dataGrid}>
                  {sourceDataPoints.map((dp, i) => (
                    <View key={i} style={styles.dataCard}>
                      <Text style={styles.dataLabel}>{dp.label}</Text>
                      <Text style={styles.dataValue}>{dp.value}</Text>
                    </View>
                  ))}
                </View>
              </>
            )}

            <View style={styles.trustNote}>
              <Info size={14} color={Colors.textSecondary} />
              <Text style={styles.trustText}>
                GharLoop uses past grocery cycles & scans. Your data stays private to your home.
              </Text>
            </View>

            <Button
              title="Got it, thanks!"
              onPress={onClose}
              variant="primary"
              size="md"
              style={{ marginTop: Spacing.lg, marginBottom: Spacing.xl }}
            />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(29, 36, 33, 0.55)',
    justifyContent: 'flex-end',
  },
  backdrop: {
    flex: 1,
  },
  sheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    maxHeight: '85%',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    ...Shadows.lg,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  sheetTitle: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  itemTitle: {
    ...Typography.heading2,
    color: Colors.textPrimary,
  },
  closeBtn: {
    padding: Spacing.xs,
  },
  content: {
    marginTop: Spacing.md,
  },
  summaryCard: {
    backgroundColor: Colors.primarySoft,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary,
  },
  summaryTitle: {
    ...Typography.subheading,
    color: Colors.primaryDark,
    fontWeight: '700',
  },
  predictionText: {
    ...Typography.bodySmall,
    color: Colors.textPrimary,
    marginTop: 4,
  },
  sectionLabel: {
    ...Typography.labelBold,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    marginTop: Spacing.sm,
    marginBottom: Spacing.xs,
  },
  reasonsList: {
    backgroundColor: Colors.surfaceAlt,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  reasonRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
    marginTop: 7,
    marginRight: Spacing.sm,
  },
  reasonText: {
    ...Typography.bodyMedium,
    color: Colors.textPrimary,
    flex: 1,
    lineHeight: 20,
  },
  dataGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  dataCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: Colors.surfaceAlt,
    padding: Spacing.sm + 2,
    borderRadius: BorderRadius.sm,
  },
  dataLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  dataValue: {
    ...Typography.bodyMedium,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 2,
  },
  trustNote: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.lg,
    padding: Spacing.sm,
    backgroundColor: '#F7F6F1',
    borderRadius: BorderRadius.sm,
    gap: Spacing.xs,
  },
  trustText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    flex: 1,
  },
});
