import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Image 
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  ArrowLeft, 
  Bell, 
  Cpu,
  Zap, 
  Sparkles,
  Info, 
  Check, 
  Package, 
  ShoppingCart, 
  Users, 
  Lightbulb,
  ClipboardList,
  ArrowRight
} from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../src/theme';
import { useHousehold } from '../src/context/HouseholdContext';
import { WhyBottomSheet } from '../src/components/WhyBottomSheet';

export default function TodayBriefScreen() {
  const router = useRouter();
  const { inventory, markInventoryItemFinished } = useHousehold();

  const [selectedWhy, setSelectedWhy] = useState<{
    title: string;
    itemTitle: string;
    reasons: string[];
    predictionText?: string;
    sourceDataPoints?: { label: string; value: string }[];
  } | null>(null);

  const cheeseItem = inventory.find((i) => i.name.toLowerCase().includes('cheese'));

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        {/* 1. Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backBtn} 
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <ArrowLeft size={18} color="#1D2421" />
          </TouchableOpacity>

          <View style={styles.headerTitleCol}>
            <Text style={styles.headerTitle}>Today's Brief</Text>
            <Text style={styles.headerSubtitle}>AI Household Memory Intelligence</Text>
          </View>

          <TouchableOpacity 
            style={styles.notifBtn}
            onPress={() => router.push('/notifications')}
            activeOpacity={0.75}
          >
            <Bell size={18} color="#FFFFFF" />
            <View style={styles.notifBadge}>
              <Text style={styles.notifBadgeText}>3</Text>
            </View>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.mainScroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* 2. Hero Green Banner */}
          <LinearGradient
            colors={['#184833', '#26543F', '#1F4733']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroBanner}
          >
            {/* Ambient Background Graphic */}
            <Image 
              source={require('../assets/images/bill_scan_banner.jpg')} 
              style={styles.heroBgOverlay}
            />

            <View style={styles.heroTextContent}>
              <View style={styles.engineTagRow}>
                <Cpu size={13} color="#86EFAC" />
                <Text style={styles.engineTagText}>GharLoop Engine • Updated 10m ago</Text>
              </View>

              <Text style={styles.heroHeadline}>
                Your home has <Text style={{ color: '#86EFAC' }}>3 priority actions</Text> for zero waste and smooth operations today.
              </Text>
            </View>
          </LinearGradient>

          {/* 3. BRIEF CARD 1: USE FIRST (EXPIRING) */}
          <View style={[styles.briefCard, { borderLeftColor: '#DC2626' }]}>
            {/* Card Header Tag Row */}
            <View style={styles.cardTagRow}>
              <View style={styles.tagLeftGroup}>
                <View style={[styles.numberBadge, { backgroundColor: '#DC2626' }]}>
                  <Text style={styles.numberBadgeText}>1</Text>
                </View>
                <Text style={[styles.tagCategoryLabel, { color: '#DC2626' }]}>
                  USE FIRST (EXPIRING)
                </Text>
              </View>

              <TouchableOpacity 
                style={styles.whyPillBtn}
                onPress={() =>
                  setSelectedWhy({
                    title: 'Why prioritize the Cheese Block?',
                    itemTitle: 'Amul Processed Cheese Block (200g)',
                    reasons: [
                      '1 packet remaining with Aug 21 expiry date (Tomorrow).',
                      'Usual household cheese consumption is 1 block every 7 days.',
                      'You have sandwich spread at home, perfect for evening toast.',
                    ],
                    predictionText: 'Consuming tonight avoids ₹135 food waste.',
                    sourceDataPoints: [
                      { label: 'Expiry Date', value: 'Aug 21, 2026' },
                      { label: 'Days Remaining', value: '1 Day' },
                      { label: 'Remaining %', value: '40%' },
                      { label: 'Shelf Life', value: '7 Days Max' },
                    ],
                  })
                }
                activeOpacity={0.7}
              >
                <Info size={12} color="#66716C" />
                <Text style={styles.whyPillText}>Why?</Text>
              </TouchableOpacity>
            </View>

            {/* Content Row */}
            <View style={styles.cardBodyRow}>
              <View style={[styles.thumbnailSquircle, { backgroundColor: '#FEE2E2' }]}>
                <Image 
                  source={require('../assets/images/amul_cheese.jpg')} 
                  style={styles.thumbImage} 
                />
              </View>
              <View style={styles.cardCenterCol}>
                <Text style={styles.cardItemTitle}>Use the Cheese tonight</Text>
                <Text style={styles.cardItemSubtitle}>
                  Expires <Text style={{ color: '#DC2626', fontWeight: '700' }}>tomorrow (Aug 21)</Text> • ~40% block remaining
                </Text>
              </View>
            </View>

            {/* Reason Box */}
            <View style={[styles.reasonBox, { backgroundColor: '#FFF1F2' }]}>
              <Lightbulb size={13} color="#DC2626" style={{ marginTop: 2 }} />
              <Text style={[styles.reasonText, { color: '#881337' }]}>
                <Text style={{ fontWeight: '700' }}>Reason:</Text> It expires tomorrow and your family has dinner bread available.
              </Text>
            </View>

            {/* Action Buttons Row */}
            <View style={styles.cardActionsRow}>
              <TouchableOpacity
                style={styles.primaryActionBtn}
                onPress={() => {
                  if (cheeseItem) markInventoryItemFinished(cheeseItem.id);
                }}
                activeOpacity={0.8}
              >
                <Check size={14} color="#FFFFFF" strokeWidth={2.5} />
                <Text style={styles.primaryActionBtnText}>Mark as Used Tonight</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryActionBtn}
                onPress={() => router.push('/inventory')}
                activeOpacity={0.75}
              >
                <Package size={14} color="#26543F" />
                <Text style={styles.secondaryActionBtnText}>View in Inventory</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* 4. BRIEF CARD 2: RUNNING LOW */}
          <View style={[styles.briefCard, { borderLeftColor: '#EA580C' }]}>
            {/* Card Header Tag Row */}
            <View style={styles.cardTagRow}>
              <View style={styles.tagLeftGroup}>
                <View style={[styles.numberBadge, { backgroundColor: '#EA580C' }]}>
                  <Text style={styles.numberBadgeText}>2</Text>
                </View>
                <Text style={[styles.tagCategoryLabel, { color: '#EA580C' }]}>
                  RUNNING LOW
                </Text>
              </View>

              <TouchableOpacity 
                style={styles.whyPillBtn}
                onPress={() =>
                  setSelectedWhy({
                    title: 'Why alert on Red Label Tea?',
                    itemTitle: 'Brooke Bond Red Label Tea (100g left)',
                    reasons: [
                      'Red Label Tea jar is down to ~100g (Approx 3 mornings of tea for 4 people).',
                      'Normal daily tea consumption is 35g/day.',
                    ],
                    predictionText: 'Refill needed before Sunday to prevent running dry.',
                    sourceDataPoints: [
                      { label: 'Days Remaining', value: '3 Days' },
                      { label: 'Consumption Rate', value: '4 cups/day' },
                    ],
                  })
                }
                activeOpacity={0.7}
              >
                <Info size={12} color="#66716C" />
                <Text style={styles.whyPillText}>Why?</Text>
              </TouchableOpacity>
            </View>

            {/* Content Row */}
            <View style={styles.cardBodyRow}>
              <View style={[styles.thumbnailSquircle, { backgroundColor: '#FFEDD5' }]}>
                <Image 
                  source={require('../assets/images/tea_bowl.jpg')} 
                  style={styles.thumbImage} 
                />
              </View>
              <View style={styles.cardCenterCol}>
                <Text style={styles.cardItemTitle}>Red Label Tea is down to 100g</Text>
                <Text style={styles.cardItemSubtitle}>
                  3 days left at current 4 cups/day rate
                </Text>
              </View>
            </View>

            {/* Reason Box */}
            <View style={[styles.reasonBox, { backgroundColor: '#FFF7ED' }]}>
              <Lightbulb size={13} color="#EA580C" style={{ marginTop: 2 }} />
              <Text style={[styles.reasonText, { color: '#9A3412' }]}>
                <Text style={{ fontWeight: '700' }}>Reason:</Text> Household consumes 35g/day. Refill needed before Sunday.
              </Text>
            </View>

            {/* Action Button */}
            <TouchableOpacity
              style={styles.mintPillBtn}
              onPress={() => router.push('/shopping')}
              activeOpacity={0.75}
            >
              <ShoppingCart size={14} color="#26543F" />
              <Text style={styles.mintPillBtnText}>Go to Shopping List</Text>
            </TouchableOpacity>
          </View>

          {/* 5. BRIEF CARD 3: FAMILY REQUESTS */}
          <View style={[styles.briefCard, { borderLeftColor: '#9333EA' }]}>
            {/* Card Header Tag Row */}
            <View style={styles.cardTagRow}>
              <View style={styles.tagLeftGroup}>
                <View style={[styles.numberBadge, { backgroundColor: '#9333EA' }]}>
                  <Text style={styles.numberBadgeText}>3</Text>
                </View>
                <Text style={[styles.tagCategoryLabel, { color: '#9333EA' }]}>
                  FAMILY REQUESTS
                </Text>
              </View>

              <TouchableOpacity 
                style={styles.whyPillBtn}
                onPress={() =>
                  setSelectedWhy({
                    title: 'Why show Family Requests?',
                    itemTitle: 'Mom requested 2 items for D-Mart',
                    reasons: [
                      'Mom requested Surf Excel Matic 2kg & Good Day Biscuits yesterday evening.',
                      'Harsh has scheduled a D-Mart visit for this weekend.',
                    ],
                    predictionText: 'Both items are synced with your personal shopping checklist.',
                    sourceDataPoints: [
                      { label: 'Requested By', value: 'Mom' },
                      { label: 'Store Target', value: 'D-Mart' },
                    ],
                  })
                }
                activeOpacity={0.7}
              >
                <Info size={12} color="#66716C" />
                <Text style={styles.whyPillText}>Why?</Text>
              </TouchableOpacity>
            </View>

            {/* Content Row */}
            <View style={styles.cardBodyRow}>
              <View style={[styles.thumbnailSquircle, { backgroundColor: '#F3E8FF' }]}>
                <Image 
                  source={require('../assets/images/mom_avatar.jpg')} 
                  style={styles.thumbImage} 
                />
              </View>
              <View style={styles.cardCenterCol}>
                <Text style={styles.cardItemTitle}>Mom requested 2 items for D-Mart</Text>
                <Text style={styles.cardItemSubtitle}>
                  Surf Excel Matic 2kg & Good Day Biscuits
                </Text>
              </View>
            </View>

            {/* Action Button */}
            <TouchableOpacity
              style={styles.primaryPillBtn}
              onPress={() => router.push('/(tabs)/family')}
              activeOpacity={0.8}
            >
              <Users size={14} color="#FFFFFF" />
              <Text style={styles.primaryPillBtnText}>View Family Requests</Text>
            </TouchableOpacity>
          </View>

          {/* 6. BRIEF CARD 4: SMART SAVINGS */}
          <View style={[styles.briefCard, { borderLeftColor: '#16A34A' }]}>
            {/* Card Header Tag Row */}
            <View style={styles.cardTagRow}>
              <View style={styles.tagLeftGroup}>
                <View style={[styles.numberBadge, { backgroundColor: '#16A34A' }]}>
                  <Text style={styles.numberBadgeText}>4</Text>
                </View>
                <Text style={[styles.tagCategoryLabel, { color: '#16A34A' }]}>
                  SMART SAVINGS
                </Text>
              </View>

              <TouchableOpacity 
                style={styles.whyPillBtn}
                onPress={() =>
                  setSelectedWhy({
                    title: 'How does Skip Ketchup save ₹145?',
                    itemTitle: 'Maggi Rich Tomato Ketchup (1kg)',
                    reasons: [
                      'Household pantry has 2 bottles in inventory (~1.4 bottles full).',
                      'Expiry date is Feb 2027.',
                      'Estimated monthly ketchup usage is only 200g.',
                    ],
                    predictionText: 'Skipping on your next grocery run saves ₹145 with zero stockout risk.',
                    sourceDataPoints: [
                      { label: 'Current Inventory', value: '2 Bottles' },
                      { label: 'Remaining Fullness', value: '70%' },
                      { label: 'Estimated Savings', value: '₹145' },
                    ],
                  })
                }
                activeOpacity={0.7}
              >
                <Info size={12} color="#66716C" />
                <Text style={styles.whyPillText}>Why?</Text>
              </TouchableOpacity>
            </View>

            {/* Content Row */}
            <View style={styles.cardBodyRow}>
              <View style={[styles.thumbnailSquircle, { backgroundColor: '#DCFCE7' }]}>
                <Text style={{ fontSize: 26 }}>💰</Text>
              </View>
              <View style={styles.cardCenterCol}>
                <Text style={styles.cardItemTitle}>Skip Ketchup: Save ₹145</Text>
                <Text style={styles.cardItemSubtitle}>
                  2 full bottles already in household pantry
                </Text>
              </View>
            </View>

            {/* Action Button */}
            <TouchableOpacity
              style={styles.mintPillBtn}
              onPress={() => router.push('/shopping')}
              activeOpacity={0.75}
            >
              <Check size={14} color="#26543F" strokeWidth={2.5} />
              <Text style={styles.mintPillBtnText}>View Savings Details</Text>
            </TouchableOpacity>
          </View>

          {/* 7. FLOATING BOTTOM SUMMARY BAR */}
          <View style={styles.bottomSummaryBar}>
            <View style={styles.summaryLeftCol}>
              <View style={styles.summaryIconCircle}>
                <ClipboardList size={16} color="#26543F" />
              </View>
              <View style={{ marginLeft: 10 }}>
                <Text style={styles.summaryTitle}>Today's Summary</Text>
                <Text style={styles.summarySubtitle}>3 actions • 1 request • Save ₹145</Text>
              </View>
            </View>

            <TouchableOpacity 
              style={styles.viewInsightsBtn}
              onPress={() => router.push('/smart-insights')}
              activeOpacity={0.85}
            >
              <Text style={styles.viewInsightsBtnText}>View All Insights →</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>

        {/* Why Explanation Bottom Sheet Modal */}
        <WhyBottomSheet
          visible={!!selectedWhy}
          title={selectedWhy?.title || ''}
          itemTitle={selectedWhy?.itemTitle || ''}
          reasons={selectedWhy?.reasons || []}
          predictionText={selectedWhy?.predictionText}
          sourceDataPoints={selectedWhy?.sourceDataPoints}
          onClose={() => setSelectedWhy(null)}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAF9',
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 10,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#ECEAE2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleCol: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1D2421',
  },
  headerSubtitle: {
    fontSize: 11.5,
    color: '#66716C',
    marginTop: 1,
  },
  notifBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#26543F',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notifBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#DC2626',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  notifBadgeText: {
    fontSize: 9.5,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 12,
  },
  mainScroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 40,
  },
  heroBanner: {
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    position: 'relative',
    overflow: 'hidden',
    ...Shadows.sm,
  },
  heroBgOverlay: {
    position: 'absolute',
    right: -15,
    top: -10,
    bottom: -10,
    width: 140,
    opacity: 0.22,
    resizeMode: 'cover',
  },
  heroTextContent: {
    position: 'relative',
    zIndex: 2,
  },
  engineTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  engineTagText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#D1E7DD',
  },
  heroHeadline: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 22,
  },
  briefCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#ECEAE2',
    borderLeftWidth: 4,
    marginBottom: 14,
    ...Shadows.sm,
  },
  cardTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  tagLeftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  numberBadge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  numberBadgeText: {
    fontSize: 10.5,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  tagCategoryLabel: {
    fontSize: 11.5,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  whyPillBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAF9',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 4,
  },
  whyPillText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#66716C',
  },
  cardBodyRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumbnailSquircle: {
    width: 50,
    height: 50,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginRight: 12,
  },
  thumbImage: {
    width: 44,
    height: 44,
    resizeMode: 'contain',
  },
  cardCenterCol: {
    flex: 1,
  },
  cardItemTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1D2421',
  },
  cardItemSubtitle: {
    fontSize: 12,
    color: '#66716C',
    marginTop: 2,
  },
  reasonBox: {
    borderRadius: 12,
    padding: 10,
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
  },
  reasonText: {
    fontSize: 11.5,
    lineHeight: 16,
    flex: 1,
  },
  cardActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
  },
  primaryActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#26543F',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    gap: 5,
  },
  primaryActionBtnText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  secondaryActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ECEAE2',
    gap: 5,
  },
  secondaryActionBtnText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#26543F',
  },
  mintPillBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAF3EE',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    gap: 5,
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  mintPillBtnText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#26543F',
  },
  primaryPillBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#26543F',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    gap: 5,
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  primaryPillBtnText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  bottomSummaryBar: {
    backgroundColor: '#26543F',
    borderRadius: 20,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
    marginBottom: 20,
    ...Shadows.sm,
  },
  summaryLeftCol: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#EAF3EE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  summaryTitle: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  summarySubtitle: {
    fontSize: 10.5,
    color: '#D1E7DD',
    marginTop: 1,
  },
  viewInsightsBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
  },
  viewInsightsBtnText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
