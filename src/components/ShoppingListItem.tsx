import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Check, ShieldAlert } from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../theme';
import { ShoppingItem } from '../types';
import { StatusBadge } from './StatusBadge';
import { useHousehold } from '../context/HouseholdContext';

interface ShoppingListItemProps {
  item: ShoppingItem;
  onWhyPress?: () => void;
}

export const ShoppingListItem: React.FC<ShoppingListItemProps> = ({ item, onWhyPress }) => {
  const { toggleShoppingItemBought } = useHousehold();

  const isDontBuy = item.priority === 'DONT_BUY';

  return (
    <View
      style={[
        styles.card,
        item.isBought && styles.cardBought,
        isDontBuy && styles.cardDontBuy,
      ]}
    >
      <View style={styles.contentRow}>
        {/* Checkbox */}
        {!isDontBuy ? (
          <TouchableOpacity
            style={[
              styles.checkbox,
              item.isBought && styles.checkboxBought,
            ]}
            onPress={() => toggleShoppingItemBought(item.id)}
            activeOpacity={0.7}
          >
            {item.isBought && <Check size={13} color="#FFFFFF" strokeWidth={3} />}
          </TouchableOpacity>
        ) : (
          <View style={styles.dontBuyIcon}>
            <ShieldAlert size={18} color={Colors.attention} />
          </View>
        )}

        {/* Center item details */}
        <View style={styles.detailsCol}>
          <View style={styles.titleRow}>
            <Text
              style={[
                styles.name,
                item.isBought && styles.nameBought,
                isDontBuy && styles.nameDontBuy,
              ]}
              numberOfLines={1}
            >
              {item.name}
            </Text>
          </View>

          <Text style={styles.metaText} numberOfLines={1}>
            {item.displayQuantity} • ₹{item.priceEst} est. • {item.store}
          </Text>

          {item.stockRemainingText && !isDontBuy && (
            <Text style={styles.stockNote} numberOfLines={1}>
              {item.stockRemainingText}
            </Text>
          )}

          {/* AI Reason for DON'T BUY */}
          {isDontBuy && item.reason && (
            <View style={styles.reasonBox}>
              <Text style={styles.reasonText}>
                ⚠️ <Text style={{ fontWeight: '700' }}>AI Check:</Text> {item.reason}
              </Text>
            </View>
          )}

          <View style={styles.badgeRow}>
            <StatusBadge status={item.priority} size="sm" />
            {item.requestedBy && (
              <View style={styles.requestedBadge}>
                <Text style={styles.requestedText}>For {item.requestedBy}</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Shadows.sm,
  },
  cardBought: {
    opacity: 0.55,
    backgroundColor: Colors.surfaceAlt,
  },
  cardDontBuy: {
    backgroundColor: '#FFF9F5',
    borderColor: 'rgba(217, 119, 69, 0.3)',
    borderLeftWidth: 3.5,
    borderLeftColor: Colors.attention,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.8,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
    marginRight: 12,
  },
  checkboxBought: {
    backgroundColor: Colors.primary,
  },
  dontBuyIcon: {
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  detailsCol: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    lineHeight: 18,
  },
  nameBought: {
    textDecorationLine: 'line-through',
    color: Colors.textSecondary,
  },
  nameDontBuy: {
    color: Colors.textPrimary,
  },
  metaText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  stockNote: {
    fontSize: 11,
    color: Colors.attention,
    fontWeight: '600',
    marginTop: 2,
  },
  reasonBox: {
    backgroundColor: Colors.attentionSoft,
    padding: 8,
    borderRadius: BorderRadius.sm,
    marginTop: 6,
    marginBottom: 2,
  },
  reasonText: {
    fontSize: 11.5,
    color: '#9C4212',
    lineHeight: 16,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
  },
  requestedBadge: {
    backgroundColor: '#FDF2F8',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: BorderRadius.round,
  },
  requestedText: {
    color: '#BE185D',
    fontWeight: '700',
    fontSize: 9.5,
  },
});
