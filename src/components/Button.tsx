import React from 'react';
import { 
  TouchableOpacity, 
  Text, 
  StyleSheet, 
  ActivityIndicator, 
  ViewStyle, 
  TextStyle 
} from 'react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost' | 'warm';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  style,
  textStyle,
  fullWidth = false,
}) => {
  let bg = Colors.primary;
  let textColor = Colors.textInverse;
  let borderColor = 'transparent';
  let borderWidth = 0;

  switch (variant) {
    case 'primary':
      bg = Colors.primary;
      textColor = Colors.textInverse;
      break;
    case 'secondary':
      bg = Colors.primarySoft;
      textColor = Colors.primary;
      break;
    case 'outline':
      bg = 'transparent';
      textColor = Colors.textPrimary;
      borderColor = Colors.border;
      borderWidth = 1;
      break;
    case 'danger':
      bg = Colors.danger;
      textColor = Colors.textInverse;
      break;
    case 'ghost':
      bg = 'transparent';
      textColor = Colors.primary;
      break;
    case 'warm':
      bg = Colors.attention;
      textColor = Colors.textInverse;
      break;
  }

  const getPadding = () => {
    switch (size) {
      case 'sm':
        return { paddingVertical: 8, paddingHorizontal: 12 };
      case 'lg':
        return { paddingVertical: 15, paddingHorizontal: 24 };
      default:
        return { paddingVertical: 12, paddingHorizontal: 18 };
    }
  };

  const getFontSize = () => {
    switch (size) {
      case 'sm':
        return Typography.bodySmall;
      case 'lg':
        return Typography.bodyLarge;
      default:
        return Typography.subheading;
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={[
        styles.base,
        getPadding(),
        {
          backgroundColor: disabled ? '#D1D5DB' : bg,
          borderColor: disabled ? 'transparent' : borderColor,
          borderWidth,
        },
        variant === 'primary' && !disabled && Shadows.sm,
        fullWidth && styles.fullWidth,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} size="small" />
      ) : (
        <>
          {icon && iconPosition === 'left' && icon}
          <Text
            style={[
              getFontSize(),
              {
                color: disabled ? '#9CA3AF' : textColor,
                fontWeight: '600',
                marginLeft: icon && iconPosition === 'left' ? Spacing.xs + 2 : 0,
                marginRight: icon && iconPosition === 'right' ? Spacing.xs + 2 : 0,
              },
              textStyle,
            ]}
          >
            {title}
          </Text>
          {icon && iconPosition === 'right' && icon}
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BorderRadius.md,
  },
  fullWidth: {
    width: '100%',
  },
});
