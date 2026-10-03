import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Clock, ChevronRight } from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../theme';
import { InventoryItem } from '../types';
import { StatusBadge } from './StatusBadge';
import { useHousehold } from '../context/HouseholdContext';

interface InventoryItemRowProps {
  item: InventoryItem;
  onPress?: () => void;
  showQuickAction?: boolean;
}

export const InventoryItemRow: React.FC<InventoryItemRowProps> = ({
  item,
  onPress,
  showQuickAction = true,
}) => {
  const router = useRouter();
  const { markInventoryItemFinished } = useHousehold();

  const handleRowPress = () => {
    if (onPress) {
      onPress();
    } else {
      router.push(`/product/${item.id}`);
    }
  };

  const isUrgent = item.status === 'USE_SOON';
  const isFinished = item.isFinished || item.quantity === 0;

  return (
    <TouchableOpacity
      style={[
        styles.row,
        isFinished && styles.rowFinished,
      ]}
      onPress={handleRowPress}
      activeOpacity={0.7}
    >
      <View style={styles.leftCol}>
        <View style={[styles.emojiContainer, isFinished && styles.emojiFinished]}>
          <Text style={styles.emoji}>{item.emoji}</Text>
        </View>
      </View>

      <View style={styles.centerCol}>
        <Text
          style={[
            styles.name,
            isFinished && styles.nameFinished,
          ]}
          numberOfLines={1}
        >
          {item.name}
        </Text>

        <Text style={styles.detailsText} numberOfLines={1}>
          {item.displayQuantity} • {item.brand}
        </Text>

        <View style={styles.statusRow}>
          <StatusBadge status={item.status} size="sm" />
          <View style={styles.expiryTag}>
            <Clock size={11} color={isUrgent ? Colors.danger : Colors.textSecondary} />
            <Text
              style={[
                styles.expiryText,
                isUrgent && styles.expiryTextUrgent,
              ]}
              numberOfLines={1}
            >
              {item.expiryFormatted}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.rightCol}>
        {showQuickAction && !isFinished ? (
          <TouchableOpacity
            style={styles.finishBtn}
            onPress={(e) => {
              e.stopPropagation();
              markInventoryItemFinished(item.id);
            }}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            activeOpacity={0.7}
          >
            <Text style={styles.finishBtnText}>Finished</Text>
          </TouchableOpacity>
        ) : (
          <ChevronRight size={16} color={Colors.textMuted} />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: BorderRadius.lg,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Shadows.sm,
  },
  rowFinished: {
    opacity: 0.6,
    backgroundColor: Colors.surfaceAlt,
  },
  leftCol: {
    marginRight: 12,
  },
  emojiContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceAlt,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emojiFinished: {
    backgroundColor: '#E5E7EB',
  },
  emoji: {
    fontSize: 20,
  },
  centerCol: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    lineHeight: 18,
  },
  nameFinished: {
    textDecorationLine: 'line-through',
    color: Colors.textSecondary,
  },
  detailsText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 5,
  },
  expiryTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  expiryText: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  expiryTextUrgent: {
    color: Colors.danger,
    fontWeight: '700',
  },
  rightCol: {
    marginLeft: 8,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  finishBtn: {
    backgroundColor: Colors.surfaceAlt,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: BorderRadius.round,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  finishBtnText: {
    fontSize: 11,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
});
