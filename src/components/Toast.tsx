import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { CheckCircle2, X } from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../theme';
import { useHousehold } from '../context/HouseholdContext';

export const Toast: React.FC = () => {
  const { activeToast, hideToast } = useHousehold();

  if (!activeToast) return null;

  return (
    <View style={styles.container} pointerEvents="box-none">
      <View style={styles.toastCard}>
        <View style={styles.iconCircle}>
          <CheckCircle2 size={18} color="#86EFAC" strokeWidth={2.4} />
        </View>
        <Text style={styles.text} numberOfLines={2}>
          {activeToast}
        </Text>
        <TouchableOpacity 
          onPress={hideToast} 
          style={styles.closeBtn} 
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          activeOpacity={0.7}
        >
          <X size={14} color="#D1E7DD" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 124,
    left: 16,
    right: 16,
    zIndex: 9999,
    alignItems: 'center',
  },
  toastCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#164E33',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#26543F',
    width: '100%',
    ...Shadows.lg,
  },
  iconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(134, 239, 172, 0.16)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  text: {
    fontSize: 13,
    color: '#FFFFFF',
    fontWeight: '700',
    flex: 1,
    marginRight: 10,
    lineHeight: 18,
  },
  closeBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
