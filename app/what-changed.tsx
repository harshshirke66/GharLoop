import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Sparkles, 
  ArrowRight, 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  RefreshCw
} from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../src/theme';
import { useHousehold } from '../src/context/HouseholdContext';
import { Header } from '../src/components/Header';
import { Card } from '../src/components/Card';
import { Button } from '../src/components/Button';

export default function WhatChangedScreen() {
  const router = useRouter();
  const { timelineEvents } = useHousehold();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Header
        title="What Changed"
        subtitle="Household Delta Since Last Scan"
        showBack={true}
        showNotif={true}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Banner */}
        <View style={styles.banner}>
          <View style={styles.badgeRow}>
            <RefreshCw size={16} color={Colors.primary} />
            <Text style={styles.badgeText}>SINCE LAST SCAN (24 HOURS)</Text>
          </View>
          <Text style={styles.bannerTitle}>4 Household Updates Logged</Text>
          <Text style={styles.bannerDesc}>
            GharLoop automatically updated inventory levels, shopping recommendations, and family notifications.
          </Text>
        </View>

        {/* Change Groups */}
        <View style={styles.changeGroup}>
          <Text style={styles.groupLabel}>CONSUMED / FINISHED</Text>
          <Card variant="elevated" style={styles.changeCard}>
            <View style={styles.changeRow}>
              <Text style={{ fontSize: 24 }}>🍞</Text>
              <View style={{ flex: 1, marginLeft: Spacing.md }}>
                <Text style={styles.changeItemName}>Britannia Whole Wheat Bread</Text>
                <Text style={styles.changeItemDetail}>Finished at 8:30 AM • Auto-queued to Blinkit list</Text>
              </View>
              <View style={[styles.statusTag, { backgroundColor: Colors.dangerSoft }]}>
                <Text style={[styles.statusTagText, { color: Colors.danger }]}>0 Left</Text>
              </View>
            </View>
          </Card>
        </View>

        <View style={styles.changeGroup}>
          <Text style={styles.groupLabel}>QUANTITY REDUCED</Text>
          <Card variant="elevated" style={styles.changeCard}>
            <View style={styles.changeRow}>
              <Text style={{ fontSize: 24 }}>🥛</Text>
              <View style={{ flex: 1, marginLeft: Spacing.md }}>
                <Text style={styles.changeItemName}>Amul Taaza Milk (500ml)</Text>
                <Text style={styles.changeItemDetail}>2 packets → 1 packet remaining (Morning tea & oats)</Text>
              </View>
              <View style={[styles.statusTag, { backgroundColor: Colors.warningSoft }]}>
                <Text style={[styles.statusTagText, { color: Colors.warning }]}>Low</Text>
              </View>
            </View>
          </Card>
        </View>

        <View style={styles.changeGroup}>
          <Text style={styles.groupLabel}>ADDED BY FAMILY</Text>
          <Card variant="elevated" style={styles.changeCard}>
            <View style={styles.changeRow}>
              <Text style={{ fontSize: 24 }}>👩</Text>
              <View style={{ flex: 1, marginLeft: Spacing.md }}>
                <Text style={styles.changeItemName}>Surf Excel & Good Day Biscuits</Text>
                <Text style={styles.changeItemDetail}>Mom added to your D-Mart shopping list</Text>
              </View>
              <View style={[styles.statusTag, { backgroundColor: Colors.primarySoft }]}>
                <Text style={[styles.statusTagText, { color: Colors.primary }]}>2 items</Text>
              </View>
            </View>
          </Card>
        </View>

        <View style={styles.changeGroup}>
          <Text style={styles.groupLabel}>EXPIRING SOON</Text>
          <Card variant="elevated" style={styles.changeCard}>
            <View style={styles.changeRow}>
              <Text style={{ fontSize: 24 }}>🧀</Text>
              <View style={{ flex: 1, marginLeft: Spacing.md }}>
                <Text style={styles.changeItemName}>Amul Processed Cheese Block</Text>
                <Text style={styles.changeItemDetail}>Expires tomorrow (Aug 21) • Suggested for dinner toast</Text>
              </View>
              <View style={[styles.statusTag, { backgroundColor: Colors.dangerSoft }]}>
                <Text style={[styles.statusTagText, { color: Colors.danger }]}>1d left</Text>
              </View>
            </View>
          </Card>
        </View>

        {/* CTA Buttons */}
        <View style={styles.ctaGroup}>
          <Button
            title="View Full Household Memory Timeline"
            onPress={() => router.push('/memory')}
            variant="primary"
            size="lg"
            fullWidth
            icon={<Clock size={18} color="#FFFFFF" />}
          />
          <Button
            title="Go to Today's AI Brief"
            onPress={() => router.push('/today-brief')}
            variant="outline"
            size="md"
            fullWidth
            style={{ marginTop: Spacing.sm }}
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
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  badgeText: {
    ...Typography.caption,
    fontWeight: '800',
    color: Colors.primaryDark,
    letterSpacing: 0.5,
  },
  bannerTitle: {
    ...Typography.heading2,
    color: Colors.primaryDark,
  },
  bannerDesc: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginTop: 4,
    lineHeight: 18,
  },
  changeGroup: {
    marginBottom: Spacing.md,
  },
  groupLabel: {
    ...Typography.labelBold,
    color: Colors.textSecondary,
    letterSpacing: 0.5,
    marginBottom: Spacing.xs,
  },
  changeCard: {
    padding: Spacing.md,
  },
  changeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  changeItemName: {
    ...Typography.subheading,
    color: Colors.textPrimary,
  },
  changeItemDetail: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  statusTag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.round,
  },
  statusTagText: {
    ...Typography.caption,
    fontWeight: '700',
  },
  ctaGroup: {
    marginTop: Spacing.md,
  },
});
