import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Brain, Clock, Sparkles, PlusCircle } from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../src/theme';
import { useHousehold } from '../src/context/HouseholdContext';
import { Header } from '../src/components/Header';
import { MemoryTimelineItem } from '../src/components/MemoryTimelineItem';
import { Button } from '../src/components/Button';

export default function HouseholdMemoryScreen() {
  const router = useRouter();
  const { timelineEvents } = useHousehold();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Header
        title="Household Memory"
        subtitle="The living log of your home"
        showBack={true}
        showNotif={true}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Memory Paradigm Header */}
        <View style={styles.banner}>
          <View style={styles.bannerBadge}>
            <Brain size={16} color={Colors.primary} />
            <Text style={styles.bannerBadgeText}>Continuous Household Memory</Text>
          </View>
          <Text style={styles.bannerTitle}>Your home never forgets a purchase or expiry</Text>
          <Text style={styles.bannerSubtitle}>
            Every bill scan, consumption change, and family request builds your household intelligence over time.
          </Text>
        </View>

        {/* Chronological Timeline */}
        <View style={styles.timelineSection}>
          <Text style={styles.timelineTitle}>TIMELINE OF EVENTS</Text>
          {timelineEvents.map((event, index) => (
            <MemoryTimelineItem
              key={event.id}
              event={event}
              isLast={index === timelineEvents.length - 1}
            />
          ))}
        </View>

        {/* Action CTAs */}
        <View style={styles.actions}>
          <Button
            title="Scan New Receipt to Memory"
            onPress={() => router.push('/scan/bill')}
            variant="primary"
            size="lg"
            fullWidth
            icon={<PlusCircle size={18} color="#FFFFFF" />}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.xxxl,
  },
  banner: {
    backgroundColor: Colors.primarySoft,
    padding: Spacing.lg,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(49, 92, 76, 0.15)',
  },
  bannerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  bannerBadgeText: {
    ...Typography.caption,
    fontWeight: '800',
    color: Colors.primaryDark,
    letterSpacing: 0.3,
  },
  bannerTitle: {
    ...Typography.heading2,
    color: Colors.primaryDark,
  },
  bannerSubtitle: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginTop: 4,
    lineHeight: 18,
  },
  timelineSection: {
    marginBottom: Spacing.lg,
  },
  timelineTitle: {
    ...Typography.labelBold,
    color: Colors.textSecondary,
    letterSpacing: 0.5,
    marginBottom: Spacing.md,
  },
  actions: {
    marginTop: Spacing.sm,
  },
});
