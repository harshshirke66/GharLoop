import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors, Typography, BorderRadius, Spacing } from '../theme';
import { StoreType } from '../types';

interface StoreSelectorProps {
  selectedStore: StoreType | 'All';
  onSelectStore: (store: StoreType | 'All') => void;
  showAll?: boolean;
}

export const STORES: (StoreType | 'All')[] = ['D-Mart', 'Blinkit', 'Zepto', 'Local Store'];

export const StoreSelector: React.FC<StoreSelectorProps> = ({
  selectedStore,
  onSelectStore,
  showAll = true,
}) => {
  const storeList = showAll ? (['All', ...STORES] as (StoreType | 'All')[]) : STORES;

  const getStoreEmoji = (store: StoreType | 'All') => {
    switch (store) {
      case 'D-Mart':
        return '🛒';
      case 'Blinkit':
        return '⚡';
      case 'Zepto':
        return '🚀';
      case 'Local Store':
        return '🏪';
      default:
        return '📋';
    }
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {storeList.map((store) => {
        const isSelected = selectedStore === store;
        return (
          <TouchableOpacity
            key={store}
            onPress={() => onSelectStore(store)}
            style={[
              styles.chip,
              isSelected && styles.chipSelected,
            ]}
            activeOpacity={0.7}
          >
            <Text style={styles.chipEmoji}>{getStoreEmoji(store)}</Text>
            <Text
              style={[
                styles.chipText,
                isSelected && styles.chipTextSelected,
              ]}
            >
              {store}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.round,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipEmoji: {
    fontSize: 14,
    marginRight: 6,
  },
  chipText: {
    ...Typography.bodySmall,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  chipTextSelected: {
    color: Colors.textInverse,
  },
});
