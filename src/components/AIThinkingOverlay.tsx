import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Modal, ActivityIndicator } from 'react-native';
import { Sparkles, Brain, CheckCircle2 } from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../theme';

interface AIThinkingOverlayProps {
  visible: boolean;
  steps: string[];
  currentStepIndex?: number;
  onComplete?: () => void;
  title?: string;
  durationMs?: number;
}

export const AIThinkingOverlay: React.FC<AIThinkingOverlayProps> = ({
  visible,
  steps,
  currentStepIndex: propStepIndex,
  onComplete,
  title = 'GharLoop AI Memory Engine',
  durationMs = 2200,
}) => {
  const [internalStepIndex, setInternalStepIndex] = useState(0);

  useEffect(() => {
    if (!visible) {
      setInternalStepIndex(0);
      return;
    }

    const stepTime = durationMs / Math.max(1, steps.length);
    const interval = setInterval(() => {
      setInternalStepIndex((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 300);
          return prev;
        }
      });
    }, stepTime);

    return () => clearInterval(interval);
  }, [visible, steps.length, durationMs, onComplete]);

  const activeIndex = propStepIndex !== undefined ? propStepIndex : internalStepIndex;

  if (!visible) return null;

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.card}>
          <View style={styles.aiBadge}>
            <Sparkles size={18} color={Colors.primary} />
            <Text style={styles.aiBadgeText}>{title}</Text>
          </View>

          <Text style={styles.mainTitle}>{steps[activeIndex] || 'Processing...'}</Text>

          <View style={styles.stepsContainer}>
            {steps.map((step, idx) => {
              const isCompleted = idx < activeIndex;
              const isCurrent = idx === activeIndex;
              return (
                <View key={idx} style={styles.stepRow}>
                  {isCompleted ? (
                    <CheckCircle2 size={16} color={Colors.success} />
                  ) : isCurrent ? (
                    <ActivityIndicator size="small" color={Colors.primary} />
                  ) : (
                    <View style={styles.pendingDot} />
                  )}
                  <Text
                    style={[
                      styles.stepText,
                      isCompleted && styles.stepTextDone,
                      isCurrent && styles.stepTextCurrent,
                    ]}
                  >
                    {step}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(20, 28, 24, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  card: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    ...Shadows.lg,
  },
  aiBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: BorderRadius.round,
    marginBottom: Spacing.md,
    gap: 6,
  },
  aiBadgeText: {
    ...Typography.caption,
    fontWeight: '700',
    color: Colors.primaryDark,
    letterSpacing: 0.3,
  },
  mainTitle: {
    ...Typography.heading2,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing.lg,
    minHeight: 48,
  },
  stepsContainer: {
    width: '100%',
    gap: Spacing.md,
    backgroundColor: Colors.surfaceAlt,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  pendingDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Colors.border,
    marginHorizontal: 1,
  },
  stepText: {
    ...Typography.bodySmall,
    color: Colors.textMuted,
    flex: 1,
  },
  stepTextCurrent: {
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  stepTextDone: {
    color: Colors.textSecondary,
    textDecorationLine: 'line-through',
  },
});
