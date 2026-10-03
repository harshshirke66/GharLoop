import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp, TouchableOpacity } from 'react-native';
import { Colors, BorderRadius, Shadows, Spacing } from '../theme';

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  variant?: 'elevated' | 'outlined' | 'subtle' | 'accent';
  noPadding?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  onPress,
  variant = 'elevated',
  noPadding = false,
}) => {
  let bg = Colors.surfaceCard;
  let borderColor = Colors.borderLight;
  let borderWidth = 1;

  switch (variant) {
    case 'elevated':
      bg = Colors.surfaceCard;
      borderColor = Colors.borderLight;
      break;
    case 'outlined':
      bg = Colors.surface;
      borderColor = Colors.border;
      break;
    case 'subtle':
      bg = Colors.surfaceAlt;
      borderWidth = 0;
      break;
    case 'accent':
      bg = Colors.primarySoft;
      borderColor = 'rgba(49, 92, 76, 0.15)';
      break;
  }

  const containerStyles = [
    styles.card,
    {
      backgroundColor: bg,
      borderColor,
      borderWidth,
      padding: noPadding ? 0 : Spacing.lg,
    },
    variant === 'elevated' && Shadows.sm,
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={containerStyles}>
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={containerStyles}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
});
