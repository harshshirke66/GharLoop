import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Clock, AlertTriangle } from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../theme';
import { InventoryItem } from '../types';
import { StatusBadge } from './StatusBadge';

interface ProductCardProps {
  item: InventoryItem;
  onPress?: () => void;
  variant?: 'compact' | 'urgent' | 'standard';
}

export const ProductCard: React.FC<ProductCardProps> = ({
  item,
  onPress,
  variant = 'standard',
}) => {
  const router = useRouter();

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      router.push(`/product/${item.id}`);
    }
  };

  const isUrgent = item.status === 'USE_SOON';

  return (
    <TouchableOpacity
      style={[
        styles.card,
        isUrgent && styles.cardUrgent,
      ]}
      onPress={handlePress}
      activeOpacity={0.8}
    >
      <View style={styles.topRow}>
        <View style={styles.emojiContainer}>
          <Text style={styles.emoji}>{item.emoji}</Text>
        </View>
        <StatusBadge status={item.status} size="sm" />
      </View>

      <View style={styles.titleContainer}>
        <Text style={styles.name} numberOfLines={2}>
          {item.name}
        </Text>
      </View>

      <Text style={styles.brand} numberOfLines={1}>
        {item.displayQuantity}
      </Text>

      <View style={styles.footerRow}>
        <View style={styles.expiryRow}>
          {isUrgent ? (
            <AlertTriangle size={12} color={Colors.danger} />
          ) : (
            <Clock size={12} color={Colors.textSecondary} />
          )}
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

      {/* Progress mini-bar */}
      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            {
              width: `${Math.max(8, item.remainingPercent)}%`,
              backgroundColor: isUrgent
                ? Colors.danger
                : item.remainingPercent < 30
                ? Colors.warning
                : Colors.primary,
            },
          ]}
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 172,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    ...Shadows.sm,
  },
  cardUrgent: {
    borderColor: 'rgba(217, 92, 92, 0.25)',
    backgroundColor: '#FFFBFA',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs + 2,
  },
  emojiContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surfaceAlt,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 18,
  },
  titleContainer: {
    minHeight: 38,
    justifyContent: 'center',
    marginTop: 2,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    lineHeight: 18,
  },
  brand: {
    fontSize: 11.5,
    color: Colors.textSecondary,
    marginTop: 2,
    marginBottom: Spacing.xs + 2,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  expiryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  expiryText: {
    fontSize: 11,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  expiryTextUrgent: {
    color: Colors.danger,
    fontWeight: '700',
  },
  progressTrack: {
    height: 3,
    backgroundColor: Colors.surfaceAlt,
    borderRadius: 1.5,
    marginTop: Spacing.sm,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 1.5,
  },
});
