import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Image,
  Dimensions,
  Platform 
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Calendar,
  Clock, 
  Camera, 
  Mic, 
  Bell, 
  Settings,
  ScanLine,
  ChevronRight, 
  AlertTriangle,
  ShoppingCart,
  Users,
  Sprout,
  Zap,
  HelpCircle,
  ArrowUpRight
} from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../../src/theme';
import { useHousehold } from '../../src/context/HouseholdContext';
import { WhyBottomSheet } from '../../src/components/WhyBottomSheet';

export default function HomeScreen() {
  const router = useRouter();
  const { 
    inventory, 
    shoppingList, 
    familyRequests, 
    notifications 
  } = useHousehold();

  const [showTipWhy, setShowTipWhy] = useState(false);

  const unreadNotifs = notifications.filter((n) => !n.isRead).length || 3;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* 1. Top Header Row */}
        <View style={styles.header}>
          <View style={styles.headerBrandCol}>
            <Image 
              source={require('../../assets/images/GharLoop_Logo.png')} 
              style={styles.logoImg} 
            />
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => router.push('/notifications')}
              accessibilityLabel="Notifications"
              activeOpacity={0.7}
            >
              <Bell size={19} color="#1D2421" />
              <View style={styles.notifBadge}>
                <Text style={styles.notifBadgeText}>{unreadNotifs}</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => router.push('/profile')}
              accessibilityLabel="Household Settings"
              activeOpacity={0.7}
            >
              <Settings size={19} color="#1D2421" />
            </TouchableOpacity>
          </View>
        </View>

        {/* 2. Top Quick Action Pills (4 horizontal chips) */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.quickChipsScroll}
        >
          <TouchableOpacity
            style={[styles.quickChip, styles.quickChipActive]}
            onPress={() => router.push('/today-brief')}
            activeOpacity={0.75}
          >
            <Calendar size={15} color="#FFFFFF" />
            <Text style={styles.quickChipTextActive}>Today's Brief</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickChip}
            onPress={() => router.push('/what-changed')}
            activeOpacity={0.75}
          >
            <Clock size={15} color={Colors.textPrimary} />
            <Text style={styles.quickChipText}>What Changed</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickChip}
            onPress={() => router.push('/scan/kitchen')}
            activeOpacity={0.75}
          >
            <Camera size={15} color={Colors.textPrimary} />
            <Text style={styles.quickChipText}>Kitchen Scan</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickChip}
            onPress={() => router.push('/family/new-request')}
            activeOpacity={0.75}
          >
            <Mic size={15} color={Colors.textPrimary} />
            <Text style={styles.quickChipText}>Voice Note</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* 3. Hero Section: HOME BRIEF (Lush Green Gradient Card) */}
        <View style={styles.heroGreenCard}>
          <TouchableOpacity 
            style={styles.heroTopRow} 
            onPress={() => router.push('/today-brief')}
            activeOpacity={0.8}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.heroSmallTag}>HOME BRIEF</Text>
              <Text style={styles.heroTitleText}>Here's what your home needs today</Text>
            </View>
            <ChevronRight size={20} color="#FFFFFF" />
          </TouchableOpacity>

          {/* 3 Inner White Stat Cards Row */}
          <View style={styles.heroStatsRow}>
            {/* 1. Expiring Soon */}
            <TouchableOpacity 
              style={styles.statCard} 
              onPress={() => router.push('/today-brief')}
              activeOpacity={0.8}
            >
              <View style={[styles.statIconCircle, { backgroundColor: '#FEE2E2' }]}>
                <Clock size={14} color="#DC2626" />
              </View>
              <Text style={styles.statNumber}>2</Text>
              <Text style={styles.statLabel}>Expiring Soon</Text>
              <Text style={styles.statSub}>in 3 days</Text>
            </TouchableOpacity>

            {/* 2. Running Low */}
            <TouchableOpacity 
              style={styles.statCard} 
              onPress={() => router.push('/inventory')}
              activeOpacity={0.8}
            >
              <View style={[styles.statIconCircle, { backgroundColor: '#FFEDD5' }]}>
                <Clock size={14} color="#EA580C" />
              </View>
              <Text style={styles.statNumber}>3</Text>
              <Text style={styles.statLabel}>Running Low</Text>
              <Text style={styles.statSub}>Reorder soon</Text>
            </TouchableOpacity>

            {/* 3. On Shopping List */}
            <TouchableOpacity 
              style={styles.statCard} 
              onPress={() => router.push('/shopping')}
              activeOpacity={0.8}
            >
              <View style={[styles.statIconCircle, { backgroundColor: '#DCFCE7' }]}>
                <ShoppingCart size={14} color="#16A34A" />
              </View>
              <Text style={styles.statNumber}>8</Text>
              <Text style={styles.statLabel}>On Shopping List</Text>
              <Text style={styles.statSub}>Est. ₹1,240</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 4. USE FIRST SECTION */}
        <View style={styles.sectionHeaderRow}>
          <View>
            <Text style={styles.sectionHeading}>Use First</Text>
            <Text style={styles.sectionSubtitle}>Prioritize before they expire</Text>
          </View>
          <TouchableOpacity 
            style={styles.viewAllRow}
            onPress={() => router.push('/today-brief')}
          >
            <Text style={styles.viewAllText}>View all</Text>
            <ChevronRight size={14} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Use First Horizontal Product Cards */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.useFirstScroll}
        >
          {/* Product 1: Cheese */}
          <TouchableOpacity
            style={styles.productCard}
            onPress={() => router.push('/product/item-1')}
            activeOpacity={0.8}
          >
            <View style={styles.productTopRow}>
              <Image 
                source={require('../../assets/images/amul_cheese.jpg')} 
                style={styles.productImg}
              />
              <View style={[styles.pillBadge, { backgroundColor: '#FEE2E2' }]}>
                <View style={[styles.pillDot, { backgroundColor: '#DC2626' }]} />
                <Text style={[styles.pillText, { color: '#DC2626' }]}>USE SOON</Text>
              </View>
            </View>

            <Text style={styles.productName} numberOfLines={2}>Amul Processed Cheese Block</Text>
            <Text style={styles.productQty}>1 pack (200g)</Text>

            <View style={styles.productExpiryRow}>
              <AlertTriangle size={12} color="#DC2626" />
              <Text style={[styles.productExpiryText, { color: '#DC2626', fontWeight: '600' }]}>
                Expires tomorrow
              </Text>
            </View>

            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: '80%', backgroundColor: '#DC2626' }]} />
            </View>
          </TouchableOpacity>

          {/* Product 2: Milk */}
          <TouchableOpacity
            style={styles.productCard}
            onPress={() => router.push('/product/item-2')}
            activeOpacity={0.8}
          >
            <View style={styles.productTopRow}>
              <Image 
                source={require('../../assets/images/amul_milk.jpg')} 
                style={styles.productImg}
              />
              <View style={[styles.pillBadge, { backgroundColor: '#FFEDD5' }]}>
                <View style={[styles.pillDot, { backgroundColor: '#EA580C' }]} />
                <Text style={[styles.pillText, { color: '#EA580C' }]}>LOW STOCK</Text>
              </View>
            </View>

            <Text style={styles.productName} numberOfLines={2}>Amul Taaza Toned Milk</Text>
            <Text style={styles.productQty}>1 packet (500ml)</Text>

            <View style={styles.productExpiryRow}>
              <Clock size={12} color={Colors.textSecondary} />
              <Text style={styles.productExpiryText}>Expires in 3 days</Text>
            </View>

            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: '40%', backgroundColor: '#EA580C' }]} />
            </View>
          </TouchableOpacity>

          {/* Product 3: Yogurt */}
          <TouchableOpacity
            style={styles.productCard}
            onPress={() => router.push('/product/item-3')}
            activeOpacity={0.8}
          >
            <View style={styles.productTopRow}>
              <Image 
                source={require('../../assets/images/yogurt_cup.jpg')} 
                style={styles.productImg}
              />
              <View style={[styles.pillBadge, { backgroundColor: '#DCFCE7' }]}>
                <View style={[styles.pillDot, { backgroundColor: '#16A34A' }]} />
                <Text style={[styles.pillText, { color: '#16A34A' }]}>FRESH</Text>
              </View>
            </View>

            <Text style={styles.productName} numberOfLines={2}>Yogurt</Text>
            <Text style={styles.productQty}>1 cup (100g)</Text>

            <View style={styles.productExpiryRow}>
              <Clock size={12} color={Colors.textSecondary} />
              <Text style={styles.productExpiryText}>Expires in 5 days</Text>
            </View>

            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: '90%', backgroundColor: '#16A34A' }]} />
            </View>
          </TouchableOpacity>
        </ScrollView>

        {/* 5. RUNNING LOW SECTION */}
        <View style={styles.sectionHeaderRow}>
          <View>
            <Text style={styles.sectionHeading}>Running Low</Text>
            <Text style={styles.sectionSubtitle}>Replenish before they finish</Text>
          </View>
          <TouchableOpacity 
            style={styles.viewAllRow}
            onPress={() => router.push('/inventory')}
          >
            <Text style={styles.viewAllText}>View all</Text>
            <ChevronRight size={14} color={Colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Running Low 4 Compact Square Cards */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.runningLowScroll}
        >
          {/* Tea */}
          <TouchableOpacity 
            style={styles.compactStockCard}
            onPress={() => router.push('/product/item-4')}
            activeOpacity={0.8}
          >
            <Image 
              source={require('../../assets/images/tea_bowl.jpg')} 
              style={styles.compactImg}
            />
            <Text style={styles.compactTitle}>Tea</Text>
            <Text style={styles.compactSub}>(100g left)</Text>
          </TouchableOpacity>

          {/* Sugar */}
          <TouchableOpacity 
            style={styles.compactStockCard}
            onPress={() => router.push('/product/item-7')}
            activeOpacity={0.8}
          >
            <Image 
              source={require('../../assets/images/sugar_sack.jpg')} 
              style={styles.compactImg}
            />
            <Text style={styles.compactTitle}>Sugar</Text>
            <Text style={styles.compactSub}>(~250g left)</Text>
          </TouchableOpacity>

          {/* Detergent */}
          <TouchableOpacity 
            style={styles.compactStockCard}
            onPress={() => router.push('/product/item-8')}
            activeOpacity={0.8}
          >
            <Image 
              source={require('../../assets/images/detergent_bottle.jpg')} 
              style={styles.compactImg}
            />
            <Text style={styles.compactTitle}>Detergent</Text>
            <Text style={styles.compactSub}>(1 wash left)</Text>
          </TouchableOpacity>

          {/* Cooking Oil */}
          <TouchableOpacity 
            style={styles.compactStockCard}
            onPress={() => router.push('/product/item-5')}
            activeOpacity={0.8}
          >
            <View style={styles.compactEmojiCircle}>
              <Text style={{ fontSize: 26 }}>🍾</Text>
            </View>
            <Text style={styles.compactTitle}>Cooking Oil</Text>
            <Text style={styles.compactSub}>(200ml left)</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* 6. FAMILY REQUEST ALERT CARD */}
        <TouchableOpacity 
          style={styles.familyRequestCard}
          onPress={() => router.push('/family')}
          activeOpacity={0.85}
        >
          <Image 
            source={require('../../assets/images/mom_avatar.jpg')} 
            style={styles.momAvatarImg}
          />
          <View style={styles.familyReqTextCol}>
            <Text style={styles.familyReqSubtitle}>Mom requested 2 items for D-Mart</Text>
            <Text style={styles.familyReqTitle}>Surf Excel Matic 2kg • Good Day Biscuits</Text>
            <Text style={styles.familyReqTime}>Just now</Text>
          </View>
          <TouchableOpacity 
            style={styles.viewReqPillBtn}
            onPress={() => router.push('/family')}
            activeOpacity={0.7}
          >
            <Text style={styles.viewReqPillText}>View</Text>
          </TouchableOpacity>
        </TouchableOpacity>

        {/* 7. NEXT RECOMMENDED TRIP CARD */}
        <View style={styles.nextTripCard}>
          <View style={styles.nextTripContentRow}>
            <View style={styles.nextTripTextCol}>
              <Text style={styles.nextTripTag}>NEXT RECOMMENDED TRIP</Text>
              <Text style={styles.nextTripStore}>D-Mart Superstore</Text>
              <Text style={styles.nextTripCount}>7 items queued • Est. ₹1,240</Text>
            </View>
            <Image 
              source={require('../../assets/images/shopping_cart_3d.jpg')} 
              style={styles.nextTripCartImg}
            />
          </View>

          <View style={styles.nextTripActionsRow}>
            <TouchableOpacity
              style={styles.startShopBtn}
              onPress={() => router.push('/shopping-mode')}
              activeOpacity={0.85}
            >
              <Zap size={16} color="#FFFFFF" fill="#FFFFFF" />
              <Text style={styles.startShopBtnText}>Start Shopping Mode</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.viewListBtn}
              onPress={() => router.push('/shopping')}
              activeOpacity={0.85}
            >
              <Text style={styles.viewListBtnText}>View List</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 8. TIP FROM GHARLOOP CARD */}
        <View style={styles.tipCard}>
          <View style={styles.tipHeaderRow}>
            <View style={styles.tipTagRow}>
              <Text style={{ fontSize: 16 }}>💡</Text>
              <Text style={styles.tipTagText}>Tip from GharLoop</Text>
            </View>
            <TouchableOpacity 
              style={styles.tipWhyBtn}
              onPress={() => setShowTipWhy(true)}
              activeOpacity={0.7}
            >
              <HelpCircle size={14} color="#66716C" />
              <Text style={styles.tipWhyText}>Why?</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.tipBodyRow}>
            <Text style={styles.tipBodyText}>
              You already have 2 bottles of ketchup at home (~1.4 bottles full). Skip it on your next trip to save ₹145.
            </Text>
            <Image 
              source={require('../../assets/images/ketchup_jar.jpg')} 
              style={styles.tipKetchupImg}
            />
          </View>
        </View>
      </ScrollView>

      {/* AI Explanation Modal */}
      <WhyBottomSheet
        visible={showTipWhy}
        onClose={() => setShowTipWhy(false)}
        title="Why Skip Ketchup?"
        itemTitle="Maggi Tomato Ketchup (2 bottles)"
        reasons={[
          'Pantry has 1 sealed 1kg bottle + 1 opened bottle in fridge at 70% level.',
          'Household consumption rate is ~1 bottle every 45 days.',
          'Next required purchase date calculated as: Sept 18, 2026.',
        ]}
        predictionText="Skipping this now prevents overstocking and frees up ₹145 for fresh dairy."
        sourceDataPoints={[
          { label: 'Current Stock', value: '2.0 Units' },
          { label: 'Estimated Remaining', value: '1.4 Bottles' },
          { label: 'Usage Rate', value: '22g / day' },
          { label: 'Days Remaining', value: '28 Days' },
        ]}
      />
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
  contentContainer: {
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 8,
    paddingRight: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  headerBrandCol: {
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  logoImg: {
    width: 155,
    height: 44,
    resizeMode: 'contain',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notifBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: '#D97745',
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  notifBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
  },
  scanHeaderBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#EAF3EE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickChipsScroll: {
    paddingHorizontal: 16,
    gap: 8,
    paddingBottom: 14,
  },
  quickChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 6,
  },
  quickChipActive: {
    backgroundColor: '#315C4C',
    borderColor: '#315C4C',
  },
  quickChipTextActive: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  quickChipText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#1D2421',
  },
  heroGreenCard: {
    marginHorizontal: 16,
    backgroundColor: '#26543F',
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
    ...Shadows.md,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  heroSmallTag: {
    fontSize: 11,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.75)',
    letterSpacing: 0.5,
  },
  heroTitleText: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 2,
  },
  heroStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statIconCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1D2421',
  },
  statLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#1D2421',
    marginTop: 2,
    textAlign: 'center',
  },
  statSub: {
    fontSize: 9.5,
    color: '#66716C',
    marginTop: 2,
    textAlign: 'center',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionHeading: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1D2421',
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#66716C',
    marginTop: 1,
  },
  viewAllRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  viewAllText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#315C4C',
  },
  useFirstScroll: {
    paddingHorizontal: 16,
    gap: 12,
    paddingBottom: 20,
  },
  productCard: {
    width: 154,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ECEAE2',
    ...Shadows.sm,
  },
  productTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  productImg: {
    width: 48,
    height: 48,
    resizeMode: 'contain',
    borderRadius: 8,
  },
  pillBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2.5,
    borderRadius: 10,
    gap: 3,
  },
  pillDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  pillText: {
    fontSize: 8.5,
    fontWeight: '800',
  },
  productName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1D2421',
    lineHeight: 17,
    minHeight: 34,
  },
  productQty: {
    fontSize: 11.5,
    color: '#66716C',
    marginTop: 2,
    marginBottom: 8,
  },
  productExpiryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 8,
  },
  productExpiryText: {
    fontSize: 11,
    color: '#66716C',
  },
  progressTrack: {
    height: 3,
    backgroundColor: '#F1F5F9',
    borderRadius: 1.5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 1.5,
  },
  runningLowScroll: {
    paddingHorizontal: 16,
    gap: 10,
    paddingBottom: 18,
  },
  compactStockCard: {
    width: 98,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ECEAE2',
    ...Shadows.sm,
  },
  compactImg: {
    width: 44,
    height: 44,
    resizeMode: 'contain',
    borderRadius: 8,
    marginBottom: 6,
  },
  compactEmojiCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F8FAF9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  compactTitle: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1D2421',
    textAlign: 'center',
  },
  compactSub: {
    fontSize: 10.5,
    color: '#66716C',
    marginTop: 1,
    textAlign: 'center',
  },
  familyRequestCard: {
    marginHorizontal: 16,
    backgroundColor: '#F4F9F6',
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2EFE7',
    marginBottom: 14,
    ...Shadows.sm,
  },
  momAvatarImg: {
    width: 46,
    height: 46,
    borderRadius: 23,
    marginRight: 12,
  },
  familyReqTextCol: {
    flex: 1,
  },
  familyReqSubtitle: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#2C6B4F',
  },
  familyReqTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1D2421',
    marginTop: 2,
  },
  familyReqTime: {
    fontSize: 11,
    color: '#8E9893',
    marginTop: 2,
  },
  viewReqPillBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#2C6B4F',
  },
  viewReqPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2C6B4F',
  },
  nextTripCard: {
    marginHorizontal: 16,
    backgroundColor: '#E6EFEA',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
  },
  nextTripContentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  nextTripTextCol: {
    flex: 1,
  },
  nextTripTag: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#2C6B4F',
    letterSpacing: 0.5,
  },
  nextTripStore: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1D2421',
    marginTop: 2,
  },
  nextTripCount: {
    fontSize: 12.5,
    color: '#66716C',
    marginTop: 2,
  },
  nextTripCartImg: {
    width: 58,
    height: 58,
    resizeMode: 'contain',
  },
  nextTripActionsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  startShopBtn: {
    flex: 1.2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#26543F',
    paddingVertical: 12,
    borderRadius: 14,
    gap: 6,
  },
  startShopBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  viewListBtn: {
    flex: 0.8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  viewListBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1D2421',
  },
  tipCard: {
    marginHorizontal: 16,
    backgroundColor: '#FFFDF5',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#FEEFC3',
    marginBottom: 14,
  },
  tipHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  tipTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  tipTagText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#B45309',
  },
  tipWhyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  tipWhyText: {
    fontSize: 11.5,
    color: '#66716C',
    fontWeight: '500',
  },
  tipBodyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tipBodyText: {
    flex: 1,
    fontSize: 12.5,
    color: '#1D2421',
    lineHeight: 18,
    marginRight: 10,
  },
  tipKetchupImg: {
    width: 44,
    height: 52,
    resizeMode: 'contain',
  },
});
