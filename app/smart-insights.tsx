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
  HelpCircle,
  ChevronRight,
  ArrowRight,
  Sparkles,
  ShoppingBag
} from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../src/theme';
import { WhyBottomSheet } from '../src/components/WhyBottomSheet';

interface InsightCardData {
  id: string;
  categoryPill: string;
  categoryColor: string;
  categoryBg: string;
  accentBorderColor: string;
  title: string;
  description: string;
  ctaText: string;
  ctaColor: string;
  imageSource: any;
  targetRoute: any;
  whyModalData: {
    title: string;
    itemTitle: string;
    reasons: string[];
    predictionText: string;
    sourceDataPoints: { label: string; value: string }[];
  };
}

const INSIGHTS_DATA: InsightCardData[] = [
  {
    id: '1',
    categoryPill: '🥛 Household Health',
    categoryColor: '#16A34A',
    categoryBg: '#EAF5EE',
    accentBorderColor: '#16A34A',
    title: 'Weekend Milk Surge Detected',
    description: 'Your family consumes 2–4 packets/day on Sat & Sun vs 1–1 packet on weekdays. We recommend stocking 4 packets on Friday.',
    ctaText: 'Adjust Friday Shopping →',
    ctaColor: '#16A34A',
    imageSource: require('../assets/images/amul_milk.jpg'),
    targetRoute: '/shopping',
    whyModalData: {
      title: 'Why Milk Surge?',
      itemTitle: 'Amul Taaza Milk Weekend Spike',
      reasons: [
        'Weekend consumption is 2.4× higher due to morning tea/coffee and breakfast cereals.',
        'Pantry stock on Friday evening is typically only 1.0 packet.',
        'Friday 6:00 PM auto-reminder prevents emergency weekend store runs.',
      ],
      predictionText: 'Adding 4 packets to Friday restock avoids weekend stockouts completely.',
      sourceDataPoints: [
        { label: 'Weekday Rate', value: '1.1 pkts/day' },
        { label: 'Weekend Rate', value: '2.8 pkts/day' },
        { label: 'Recommended Stock', value: '4 Packets' },
        { label: 'Target Day', value: 'Every Friday' },
      ],
    },
  },
  {
    id: '2',
    categoryPill: '🛒 Smart Savings',
    categoryColor: '#EA580C',
    categoryBg: '#FFEDD5',
    accentBorderColor: '#EA580C',
    title: 'Skip Ketchup on Next D-Mart Trip',
    description: 'You already have 2 full bottles at home. You purchased ketchup 3 times before finishing earlier bottles. Save ₹145.',
    ctaText: 'Keep or Don\'t Buy List →',
    ctaColor: '#EA580C',
    imageSource: require('../assets/images/ketchup_jar.jpg'),
    targetRoute: '/shopping',
    whyModalData: {
      title: 'Why Skip Ketchup?',
      itemTitle: 'Maggi Tomato Ketchup (2 bottles)',
      reasons: [
        'Pantry has 1 sealed 1kg bottle + 1 opened bottle in fridge at 70% level.',
        'Household consumption rate is ~1 bottle every 45 days.',
        'Next required purchase date calculated as: Sept 18, 2026.',
      ],
      predictionText: 'Skipping this purchase frees up ₹145 and prevents pantry clutter.',
      sourceDataPoints: [
        { label: 'Current Stock', value: '2.0 Units' },
        { label: 'Remaining', value: '1.4 Bottles' },
        { label: 'Usage Rate', value: '22g / day' },
        { label: 'Days Remaining', value: '28 Days' },
      ],
    },
  },
  {
    id: '3',
    categoryPill: '✦ Product Expiration',
    categoryColor: '#2563EB',
    categoryBg: '#EFF6FF',
    accentBorderColor: '#2563EB',
    title: 'Detergent Cycle Pattern (42 Days)',
    description: 'You consistently consume 750g in 21–28 day every 42±3 days. Your current detergent has ~250g left (12 days of wash).',
    ctaText: 'Added to D-Mart List →',
    ctaColor: '#2563EB',
    imageSource: require('../assets/images/detergent_bottle.jpg'),
    targetRoute: '/shopping',
    whyModalData: {
      title: 'Why Detergent Restock?',
      itemTitle: 'Surf Excel Matic Detergent (42-day cycle)',
      reasons: [
        'Household runs ~5 washing machine loads per week (~50g powder per load).',
        'Current container reached 250g threshold today.',
        'Optimal restock window is within the next 7 days.',
      ],
      predictionText: 'Pre-scheduling detergent avoids mid-week laundry interruptions.',
      sourceDataPoints: [
        { label: 'Cycle Period', value: '42 Days' },
        { label: 'Current Stock', value: '250g (~25%)' },
        { label: 'Wash Loads Left', value: '5 Loads' },
        { label: 'Confidence', value: '98%' },
      ],
    },
  },
  {
    id: '4',
    categoryPill: '🌱 Zero Food Waste',
    categoryColor: '#E11D48',
    categoryBg: '#FFE4E6',
    accentBorderColor: '#E11D48',
    title: 'Bread & Dairy Consumption Sync',
    description: 'Fresh items are consumed 40% faster in the first 48 hours. Smart batch replenishment keeps household food spoilage at 0%.',
    ctaText: 'View Fresh Inventory →',
    ctaColor: '#E11D48',
    imageSource: require('../assets/images/yogurt_cup.jpg'),
    targetRoute: '/(tabs)/inventory',
    whyModalData: {
      title: 'Why Consumption Sync?',
      itemTitle: 'Fresh Dairy & Bread Sync',
      reasons: [
        'Bread shelf-life is 4 days while yogurt cup shelf-life is 7 days.',
        'Current batch consumption is trending on schedule.',
        'Zero spoilage achieved for 14 consecutive weeks.',
      ],
      predictionText: 'Keeping fresh dairy on rolling 3-day replenishment prevents spoilage.',
      sourceDataPoints: [
        { label: 'Waste Prevented', value: '100%' },
        { label: 'Money Saved', value: '₹420 / mo' },
        { label: 'Avg Fresh Days', value: '3.2 Days' },
        { label: 'Sync Status', value: 'Optimal' },
      ],
    },
  },
];

export default function SmartInsightsScreen() {
  const router = useRouter();
  const [activeModalData, setActiveModalData] = useState<InsightCardData['whyModalData'] | null>(null);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        {/* 1. Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.circleBtn} 
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <ArrowLeft size={18} color="#1D2421" />
          </TouchableOpacity>

          <View style={styles.headerTitleCol}>
            <Text style={styles.headerTitle}>Smart Insights</Text>
            <Text style={styles.headerSubtitle}>Household Consumption Patterns</Text>
          </View>

          <TouchableOpacity 
            style={styles.circleBtn}
            onPress={() => router.push('/notifications')}
            activeOpacity={0.75}
          >
            <Bell size={18} color="#1D2421" />
            <View style={styles.notifBadge}>
              <Text style={styles.notifBadgeText}>2</Text>
            </View>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.mainScroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* 2. Top Warm Banner: Patterns & Smart Suggestions */}
          <LinearGradient
            colors={['#FFF5EC', '#FEEDDB']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.bannerCard}
          >
            <View style={styles.bannerLeftCol}>
              <View style={styles.bannerTagRow}>
                <Sparkles size={12} color="#EA580C" />
                <Text style={styles.bannerTagText}>AI ANALYSIS • DATA INTELLIGENCE</Text>
              </View>

              <Text style={styles.bannerTitle}>Patterns & Smart Suggestions</Text>
              <Text style={styles.bannerSubtitle}>
                GharLoop analyzes your household's buying, usage, and consumption trends to help you save more and waste less.
              </Text>
            </View>

            <View style={styles.bannerRightCol}>
              <Image 
                source={require('../assets/images/insight_lightbulb.jpg')} 
                style={styles.lightbulbImg}
              />
            </View>
          </LinearGradient>

          {/* 3. Insights Cards List */}
          <View style={styles.insightsList}>
            {INSIGHTS_DATA.map((item) => (
              <View 
                key={item.id} 
                style={[styles.insightCard, { borderLeftColor: item.accentBorderColor }]}
              >
                {/* Header Row */}
                <View style={styles.cardHeaderRow}>
                  <View style={[styles.categoryPill, { backgroundColor: item.categoryBg }]}>
                    <Text style={[styles.categoryPillText, { color: item.categoryColor }]}>
                      {item.categoryPill}
                    </Text>
                  </View>

                  <TouchableOpacity
                    style={styles.whyBtn}
                    onPress={() => setActiveModalData(item.whyModalData)}
                    activeOpacity={0.7}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  >
                    <HelpCircle size={14} color="#66716C" />
                    <Text style={styles.whyBtnText}>Why?</Text>
                  </TouchableOpacity>
                </View>

                {/* Body Row */}
                <View style={styles.cardBodyRow}>
                  <View style={styles.cardTextCol}>
                    <Text style={styles.cardTitle}>{item.title}</Text>
                    <Text style={styles.cardDescription}>{item.description}</Text>

                    {/* Action CTA */}
                    <TouchableOpacity
                      style={styles.ctaRow}
                      onPress={() => router.push(item.targetRoute)}
                      activeOpacity={0.75}
                    >
                      <Text style={[styles.ctaText, { color: item.ctaColor }]}>
                        {item.ctaText}
                      </Text>
                    </TouchableOpacity>
                  </View>

                  <View style={styles.cardImgCol}>
                    <Image source={item.imageSource} style={styles.productImg} />
                  </View>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Why Bottom Sheet Modal */}
      {activeModalData && (
        <WhyBottomSheet
          visible={!!activeModalData}
          onClose={() => setActiveModalData(null)}
          title={activeModalData.title}
          itemTitle={activeModalData.itemTitle}
          reasons={activeModalData.reasons}
          predictionText={activeModalData.predictionText}
          sourceDataPoints={activeModalData.sourceDataPoints}
        />
      )}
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
  circleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#ECEAE2',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  headerTitleCol: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1D2421',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#66716C',
    marginTop: 1,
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
  },
  mainScroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 40,
  },
  bannerCard: {
    borderRadius: 22,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#FED7AA',
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    ...Shadows.sm,
  },
  bannerLeftCol: {
    flex: 1,
    paddingRight: 6,
  },
  bannerTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  bannerTagText: {
    fontSize: 10.5,
    fontWeight: '800',
    color: '#EA580C',
    letterSpacing: 0.5,
  },
  bannerTitle: {
    fontSize: 17.5,
    fontWeight: '800',
    color: '#431407',
    marginBottom: 4,
    lineHeight: 22,
  },
  bannerSubtitle: {
    fontSize: 11.5,
    color: '#7C2D12',
    lineHeight: 16,
  },
  bannerRightCol: {
    width: 82,
    height: 82,
    justifyContent: 'center',
    alignItems: 'center',
  },
  lightbulbImg: {
    width: 78,
    height: 78,
    borderRadius: 16,
    resizeMode: 'contain',
  },
  insightsList: {
    gap: 14,
  },
  insightCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#ECEAE2',
    borderLeftWidth: 4.5,
    ...Shadows.sm,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  categoryPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  categoryPillText: {
    fontSize: 11,
    fontWeight: '700',
  },
  whyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  whyBtnText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#66716C',
  },
  cardBodyRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardTextCol: {
    flex: 1,
    paddingRight: 10,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1D2421',
    marginBottom: 4,
    lineHeight: 20,
  },
  cardDescription: {
    fontSize: 11.5,
    color: '#66716C',
    lineHeight: 16,
    marginBottom: 10,
  },
  ctaRow: {
    alignSelf: 'flex-start',
  },
  ctaText: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  cardImgCol: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAF9',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ECEAE2',
    overflow: 'hidden',
  },
  productImg: {
    width: 72,
    height: 72,
    resizeMode: 'contain',
  },
});
