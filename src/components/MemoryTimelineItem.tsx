import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, BorderRadius, Spacing } from '../theme';
import { TimelineEvent } from '../types';

interface MemoryTimelineItemProps {
  event: TimelineEvent;
  isLast?: boolean;
}

export const MemoryTimelineItem: React.FC<MemoryTimelineItemProps> = ({ event, isLast = false }) => {
  const getTypeColor = () => {
    switch (event.type) {
      case 'finished':
        return Colors.danger;
      case 'reduced':
        return Colors.warning;
      case 'bought':
        return Colors.success;
      case 'shopping_trip':
        return Colors.primary;
      case 'request_added':
        return Colors.attention;
      default:
        return Colors.primary;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.leftTrack}>
        <View style={[styles.iconCircle, { borderColor: getTypeColor() }]}>
          <Text style={styles.emoji}>{event.emoji}</Text>
        </View>
        {!isLast && <View style={styles.line} />}
      </View>

      <View style={styles.content}>
        <View style={styles.timeRow}>
          <Text style={styles.dateHeader}>{event.dateHeader}</Text>
          <Text style={styles.relativeTime}>{event.relativeTime}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.description}>{event.description}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: Spacing.sm,
  },
  leftTrack: {
    alignItems: 'center',
    width: 44,
    marginRight: Spacing.sm,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surface,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  emoji: {
    fontSize: 16,
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: Colors.border,
    marginVertical: 2,
  },
  content: {
    flex: 1,
    paddingBottom: Spacing.md,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  dateHeader: {
    ...Typography.labelBold,
    color: Colors.textPrimary,
  },
  relativeTime: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  title: {
    ...Typography.subheading,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  description: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
});
