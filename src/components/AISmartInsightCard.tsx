import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Sparkles, HelpCircle, ArrowRight } from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../theme';
import { AISmartInsight } from '../types';
import { WhyBottomSheet } from './WhyBottomSheet';

interface AISmartInsightCardProps {
  insight: AISmartInsight;
  onAction?: () => void;
}

export const AISmartInsightCard: React.FC<AISmartInsightCardProps> = ({ insight, onAction }) => {
  const [showWhy, setShowWhy] = useState(false);

  const getCategoryColor = () => {
    switch (insight.category) {
      case 'saving':
        return Colors.attention;
      case 'expiry':
        return Colors.danger;
      case 'prediction':
        return Colors.info;
      default:
        return Colors.primary;
    }
  };

  const getCategoryBg = () => {
    switch (insight.category) {
      case 'saving':
        return Colors.attentionSoft;
      case 'expiry':
        return Colors.dangerSoft;
      case 'prediction':
        return Colors.infoSoft;
      default:
        return Colors.primarySoft;
    }
  };

  return (
    <>
      <View style={styles.card}>
        <View style={styles.topRow}>
          <View style={[styles.badge, { backgroundColor: getCategoryBg() }]}>
            <Sparkles size={12} color={getCategoryColor()} />
            <Text style={[styles.badgeText, { color: getCategoryColor() }]}>
              {insight.badge}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.whyBtn}
            onPress={() => setShowWhy(true)}
            activeOpacity={0.7}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <HelpCircle size={14} color={Colors.textSecondary} />
            <Text style={styles.whyText}>Why?</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>{insight.title}</Text>
        <Text style={styles.reason}>{insight.reason}</Text>

        {insight.actionable && insight.ctaText && (
          <TouchableOpacity
            style={styles.ctaBtn}
            onPress={onAction}
            activeOpacity={0.8}
          >
            <Text style={styles.ctaText}>{insight.ctaText}</Text>
            <ArrowRight size={14} color={Colors.primary} />
          </TouchableOpacity>
        )}
      </View>

      <WhyBottomSheet
        visible={showWhy}
        onClose={() => setShowWhy(false)}
        title={insight.title}
        itemTitle={insight.badge}
        reasons={[
          insight.reason,
          'Derived from recurring household purchases over 60 days.',
          'Cross-referenced against current pantry and fridge inventory levels.',
        ]}
        predictionText={
          insight.impactAmount
            ? `Estimated potential saving: ₹${insight.impactAmount}`
            : 'Optimizes household consumption & reduces food waste.'
        }
        sourceDataPoints={[
          { label: 'Category', value: insight.category.toUpperCase() },
          { label: 'Confidence', value: '96%' },
          { label: 'Status', value: 'Active' },
          { label: 'Privacy', value: 'On-Device Only' },
        ]}
      />
    </>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Shadows.sm,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BorderRadius.round,
    gap: 4,
  },
  badgeText: {
    ...Typography.caption,
    fontWeight: '700',
    fontSize: 10.5,
  },
  whyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingVertical: 2,
  },
  whyText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  title: {
    ...Typography.heading2,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  reason: {
    ...Typography.bodyMedium,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  ctaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.md,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    gap: 4,
  },
  ctaText: {
    ...Typography.bodySmall,
    color: Colors.primary,
    fontWeight: '700',
  },
});
