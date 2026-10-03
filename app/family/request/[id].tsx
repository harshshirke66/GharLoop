import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Check, 
  X, 
  User, 
  Store, 
  Clock, 
  Mic, 
  Share2, 
  CheckCircle2 
} from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../../../src/theme';
import { useHousehold } from '../../../src/context/HouseholdContext';
import { Header } from '../../../src/components/Header';
import { Card } from '../../../src/components/Card';
import { Button } from '../../../src/components/Button';

export default function RequestDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { familyRequests, updateRequestStatus, showToast } = useHousehold();

  const req = familyRequests.find((r) => r.id === id);

  if (!req) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Header showBack={true} title="Request Detail" />
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>Request not found.</Text>
          <Button title="Go Back" onPress={() => router.back()} />
        </View>
      </SafeAreaView>
    );
  }

  const isCompleted = req.status === 'Bought';

  const handleMarkBought = () => {
    updateRequestStatus(req.id, 'Bought');
    router.back();
  };

  const handleCancel = () => {
    updateRequestStatus(req.id, 'Cancelled');
    router.back();
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Header
        title="Request Details"
        subtitle={`From ${req.requestedBy}`}
        showBack={true}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Main Item Card */}
        <Card variant="elevated" style={styles.mainCard}>
          <View style={styles.statusRow}>
            <View
              style={[
                styles.statusBadge,
                isCompleted ? styles.statusBadgeDone : styles.statusBadgePending,
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  isCompleted ? { color: Colors.success } : { color: Colors.attention },
                ]}
              >
                {req.status.toUpperCase()}
              </Text>
            </View>
            <Text style={styles.dateText}>{req.date}</Text>
          </View>

          <Text style={styles.itemTitle}>{req.item}</Text>

          {req.rawVoiceInput && (
            <View style={styles.voiceSnippet}>
              <Mic size={14} color={Colors.primary} />
              <Text style={styles.voiceSnippetText}>
                "{req.rawVoiceInput}"
              </Text>
            </View>
          )}

          <View style={styles.detailsGrid}>
            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>Requested By</Text>
              <Text style={styles.detailValue}>{req.requestedBy}</Text>
            </View>

            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>Assigned To</Text>
              <Text style={styles.detailValue}>{req.assignedTo}</Text>
            </View>

            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>Recommended Store</Text>
              <Text style={styles.detailValue}>{req.store}</Text>
            </View>

            <View style={styles.detailBox}>
              <Text style={styles.detailLabel}>Synced To</Text>
              <Text style={styles.detailValue}>Shared Shopping List</Text>
            </View>
          </View>
        </Card>

        {/* Action Buttons */}
        <View style={styles.actions}>
          {!isCompleted ? (
            <Button
              title="Mark as Purchased (Bought)"
              onPress={handleMarkBought}
              variant="primary"
              size="lg"
              fullWidth
              icon={<CheckCircle2 size={18} color="#FFFFFF" />}
            />
          ) : (
            <View style={styles.doneBanner}>
              <CheckCircle2 size={18} color={Colors.success} />
              <Text style={styles.doneBannerText}>This item was marked as bought</Text>
            </View>
          )}

          <Button
            title="Reassign to Another Member"
            onPress={() => showToast('Reassigned request to Dad.')}
            variant="outline"
            size="md"
            fullWidth
            style={{ marginTop: Spacing.sm }}
          />

          {!isCompleted && (
            <Button
              title="Cancel Request"
              onPress={handleCancel}
              variant="ghost"
              size="md"
              fullWidth
              textStyle={{ color: Colors.danger }}
              style={{ marginTop: Spacing.xs }}
            />
          )}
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
  notFound: {
    padding: Spacing.xl,
    alignItems: 'center',
  },
  notFoundText: {
    ...Typography.bodyMedium,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  mainCard: {
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.round,
  },
  statusBadgePending: {
    backgroundColor: Colors.attentionSoft,
  },
  statusBadgeDone: {
    backgroundColor: Colors.successSoft,
  },
  statusText: {
    ...Typography.caption,
    fontWeight: '800',
  },
  dateText: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  itemTitle: {
    ...Typography.heading1,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  voiceSnippet: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primarySoft,
    padding: Spacing.sm,
    borderRadius: BorderRadius.sm,
    gap: 6,
    marginBottom: Spacing.md,
  },
  voiceSnippetText: {
    ...Typography.caption,
    color: Colors.primaryDark,
    fontStyle: 'italic',
    flex: 1,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  detailBox: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: Colors.surfaceAlt,
    padding: Spacing.sm + 2,
    borderRadius: BorderRadius.sm,
  },
  detailLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  detailValue: {
    ...Typography.bodyMedium,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 2,
  },
  actions: {
    gap: Spacing.xs,
  },
  doneBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.successSoft,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  doneBannerText: {
    ...Typography.bodySmall,
    color: Colors.success,
    fontWeight: '700',
  },
});
