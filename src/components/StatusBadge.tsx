import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, BorderRadius, Spacing } from '../theme';
import { StockStatus, ShoppingPriority } from '../types';

interface StatusBadgeProps {
  status?: StockStatus | ShoppingPriority | 'EXPIRED' | 'CONFIRMED' | 'PENDING';
  customLabel?: string;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ 
  status = 'ENOUGH', 
  customLabel,
  size = 'sm' 
}) => {
  let label = customLabel || status.replace('_', ' ');
  let bg = Colors.primarySoft;
  let text = Colors.primary;
  let dotColor = Colors.primary;

  switch (status) {
    case 'USE_SOON':
      label = customLabel || 'USE SOON';
      bg = '#FDE8E8';
      text = '#C81E1E';
      dotColor = '#C81E1E';
      break;
    case 'RUNNING_LOW':
      label = customLabel || 'LOW STOCK';
      bg = '#FEF3C7';
      text = '#D97706';
      dotColor = '#D97706';
      break;
    case 'ENOUGH':
    case 'FRESH':
      label = customLabel || (status === 'FRESH' ? 'FRESH' : 'IN STOCK');
      bg = Colors.successSoft;
      text = Colors.success;
      dotColor = Colors.success;
      break;
    case 'EXPIRED':
      label = customLabel || 'EXPIRED';
      bg = '#F3F4F6';
      text = '#6B7280';
      dotColor = '#9CA3AF';
      break;
    case 'DONT_BUY':
      label = customLabel || "DON'T BUY";
      bg = '#FFEDD5';
      text = '#C2410C';
      dotColor = '#C2410C';
      break;
    case 'MUST_BUY':
      label = customLabel || 'MUST BUY';
      bg = '#FDE8E8';
      text = '#C81E1E';
      dotColor = '#C81E1E';
      break;
    case 'MOM_REQUESTED':
      label = customLabel || 'REQUESTED';
      bg = '#FCE7F3';
      text = '#BE185D';
      dotColor = '#BE185D';
      break;
    case 'MONTHLY_ESSENTIALS':
      label = customLabel || 'MONTHLY';
      bg = Colors.primarySoft;
      text = Colors.primary;
      dotColor = Colors.primary;
      break;
  }

  const isSmall = size === 'sm';

  return (
    <View style={[
      styles.badge, 
      { backgroundColor: bg },
      isSmall && styles.badgeSm
    ]}>
      <View style={[styles.dot, { backgroundColor: dotColor }, isSmall && styles.dotSm]} />
      <Text style={[
        styles.text, 
        { color: text },
        isSmall && styles.textSm
      ]}>
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.round,
    alignSelf: 'flex-start',
  },
  badgeSm: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    marginRight: 4,
  },
  dotSm: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginRight: 3.5,
  },
  text: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.2,
    textTransform: 'uppercase',
  },
  textSm: {
    fontSize: 9,
    lineHeight: 11,
  },
});
