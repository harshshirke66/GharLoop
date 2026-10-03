import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Calendar, RefreshCw, Pause, Play, ShoppingCart } from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../theme';
import { MonthlyEssential } from '../types';
import { useHousehold } from '../context/HouseholdContext';

interface MonthlyEssentialRowProps {
  item: MonthlyEssential;
}

export const MonthlyEssentialRow: React.FC<MonthlyEssentialRowProps> = ({ item }) => {
  const { togglePauseMonthlyEssential, addShoppingItem } = useHousehold();

  const isOverdue = item.dueInDays < 0;
  const isDueSoon = item.dueInDays >= 0 && item.dueInDays <= 7;

  return (
    <View style={[styles.card, item.isPaused && styles.cardPaused]}>
      <View style={styles.topRow}>
        <View style={styles.infoCol}>
          <Text style={[styles.name, item.isPaused && styles.textPaused]}>
            {item.name}
          </Text>
          <Text style={styles.brand}>
            {item.brand} • {item.quantity}
          </Text>
        </View>

        <View style={styles.priceCol}>
          <Text style={styles.price}>₹{item.priceEst}</Text>
          <Text style={styles.intervalText}>Every ~{item.typicalIntervalDays}d</Text>
        </View>
      </View>

      <View style={styles.statusRow}>
        <View
          style={[
            styles.dueBadge,
            isOverdue
              ? styles.dueBadgeOverdue
              : isDueSoon
              ? styles.dueBadgeSoon
              : styles.dueBadgeNormal,
            item.isPaused && styles.dueBadgePaused,
          ]}
        >
          <Calendar
            size={12}
            color={
              item.isPaused
                ? Colors.textMuted
                : isOverdue
                ? Colors.danger
                : isDueSoon
                ? Colors.warning
                : Colors.primary
            }
          />
          <Text
            style={[
              styles.dueText,
              {
                color: item.isPaused
                  ? Colors.textMuted
                  : isOverdue
                  ? Colors.danger
                  : isDueSoon
                  ? '#B45309'
                  : Colors.primary,
              },
            ]}
          >
            {item.isPaused
              ? 'Paused'
              : isOverdue
              ? `Overdue by ${Math.abs(item.dueInDays)} days`
              : item.dueInDays === 0
              ? 'Due today'
              : `Due in ${item.dueInDays} days`}
          </Text>
        </View>

        <View style={styles.actionGroup}>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => togglePauseMonthlyEssential(item.id)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            {item.isPaused ? (
              <>
                <Play size={12} color={Colors.primary} />
                <Text style={styles.actionBtnText}>Resume</Text>
              </>
            ) : (
              <>
                <Pause size={12} color={Colors.textSecondary} />
                <Text style={[styles.actionBtnText, { color: Colors.textSecondary }]}>Pause</Text>
              </>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buyNowBtn}
            onPress={() =>
              addShoppingItem({
                name: item.name,
                brand: item.brand,
                category: item.category,
                quantity: 1,
                displayQuantity: item.quantity,
                store: 'D-Mart',
                priceEst: item.priceEst,
                priority: 'MONTHLY_ESSENTIALS',
              })
            }
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <ShoppingCart size={12} color={Colors.primary} />
            <Text style={styles.buyNowText}>Add to List</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Shadows.sm,
  },
  cardPaused: {
    backgroundColor: Colors.surfaceAlt,
    opacity: 0.7,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  infoCol: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  name: {
    ...Typography.subheading,
    color: Colors.textPrimary,
  },
  textPaused: {
    color: Colors.textSecondary,
  },
  brand: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  priceCol: {
    alignItems: 'flex-end',
  },
  price: {
    ...Typography.subheading,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  intervalText: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginTop: 2,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.xs,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  dueBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.round,
    gap: 4,
  },
  dueBadgeNormal: {
    backgroundColor: Colors.primarySoft,
  },
  dueBadgeSoon: {
    backgroundColor: Colors.warningSoft,
  },
  dueBadgeOverdue: {
    backgroundColor: Colors.dangerSoft,
  },
  dueBadgePaused: {
    backgroundColor: '#E5E7EB',
  },
  dueText: {
    ...Typography.caption,
    fontWeight: '600',
  },
  actionGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceAlt,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BorderRadius.round,
    gap: 3,
  },
  actionBtnText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '600',
  },
  buyNowBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BorderRadius.round,
    gap: 3,
  },
  buyNowText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '700',
  },
});
