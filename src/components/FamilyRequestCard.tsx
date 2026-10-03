import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Mic, Check, Clock, User, Store, ChevronRight } from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../theme';
import { FamilyRequest } from '../types';
import { useHousehold } from '../context/HouseholdContext';

interface FamilyRequestCardProps {
  request: FamilyRequest;
  onPress?: () => void;
}

export const FamilyRequestCard: React.FC<FamilyRequestCardProps> = ({ request, onPress }) => {
  const router = useRouter();
  const { updateRequestStatus } = useHousehold();

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      router.push(`/family/request/${request.id}`);
    }
  };

  const isCompleted = request.status === 'Bought';

  const getMemberEmoji = (name: string) => {
    if (name.includes('Mom')) return '👩';
    if (name.includes('Dad')) return '🧔';
    if (name.includes('Harsh')) return '👨';
    return '👧';
  };

  return (
    <TouchableOpacity
      style={[
        styles.card,
        isCompleted && styles.cardCompleted,
      ]}
      onPress={handlePress}
      activeOpacity={0.75}
    >
      <View style={styles.topRow}>
        <View style={styles.memberTag}>
          <Text style={styles.memberEmoji}>{getMemberEmoji(request.requestedBy)}</Text>
          <Text style={styles.memberText}>{request.requestedBy} requested</Text>
        </View>
        <Text style={styles.dateText}>{request.date}</Text>
      </View>

      <Text
        style={[
          styles.itemTitle,
          isCompleted && styles.itemTitleCompleted,
        ]}
      >
        {request.item}
      </Text>

      {request.rawVoiceInput && (
        <View style={styles.voiceBox}>
          <Mic size={12} color={Colors.primary} />
          <Text style={styles.voiceText} numberOfLines={1}>
            "{request.rawVoiceInput}"
          </Text>
        </View>
      )}

      <View style={styles.bottomRow}>
        <View style={styles.metaBadge}>
          <Store size={12} color={Colors.textSecondary} />
          <Text style={styles.metaBadgeText}>{request.store}</Text>
        </View>

        <View style={styles.metaBadge}>
          <User size={12} color={Colors.textSecondary} />
          <Text style={styles.metaBadgeText}>For {request.assignedTo}</Text>
        </View>

        {!isCompleted ? (
          <TouchableOpacity
            style={styles.markBoughtBtn}
            onPress={(e) => {
              e.stopPropagation();
              updateRequestStatus(request.id, 'Bought');
            }}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Check size={12} color={Colors.primary} strokeWidth={2.5} />
            <Text style={styles.markBoughtText}>Got it</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.completedBadge}>
            <Check size={12} color={Colors.success} strokeWidth={2.5} />
            <Text style={styles.completedText}>Bought</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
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
  cardCompleted: {
    opacity: 0.6,
    backgroundColor: Colors.surfaceAlt,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  memberTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  memberEmoji: {
    fontSize: 14,
  },
  memberText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  dateText: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  itemTitle: {
    ...Typography.subheading,
    color: Colors.textPrimary,
    marginVertical: 4,
  },
  itemTitleCompleted: {
    textDecorationLine: 'line-through',
    color: Colors.textSecondary,
  },
  voiceBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
    gap: 6,
    marginBottom: Spacing.sm,
  },
  voiceText: {
    ...Typography.caption,
    color: Colors.primaryDark,
    fontStyle: 'italic',
    flex: 1,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginTop: 2,
  },
  metaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceAlt,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BorderRadius.round,
    gap: 4,
  },
  metaBadgeText: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  markBoughtBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.round,
    gap: 4,
  },
  markBoughtText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '700',
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
    backgroundColor: Colors.successSoft,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BorderRadius.round,
    gap: 4,
  },
  completedText: {
    ...Typography.caption,
    color: Colors.success,
    fontWeight: '600',
  },
});
