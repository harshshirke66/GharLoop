import React from 'react';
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
  Receipt, 
  Package, 
  Calendar, 
  Camera, 
  ChevronRight,
  ShieldCheck,
  Zap,
  Sparkles,
  Shield
} from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../../src/theme';

export default function ScanCenterScreen() {
  const router = useRouter();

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
            <Text style={styles.headerTitle}>Scan Center</Text>
            <Text style={styles.headerSubtitle}>What are we remembering?</Text>
          </View>

          <TouchableOpacity 
            style={styles.circleBtn}
            onPress={() => router.push('/notifications')}
            activeOpacity={0.75}
          >
            <Bell size={18} color="#1D2421" />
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
          {/* 2. Hero Green Banner: Household Memory Input */}
          <LinearGradient
            colors={['#EDF7F1', '#E3EFE8']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroCard}
          >
            <View style={styles.heroLeftCol}>
              <View style={styles.visionScannerPill}>
                <Sparkles size={11} color="#164E33" />
                <Text style={styles.visionScannerText}>AI Vision Scanner</Text>
              </View>

              <Text style={styles.heroTitle}>Household Memory Input</Text>
              <Text style={styles.heroDesc}>
                Choose a scanning mode to automatically organize groceries, track consumption, or check stock in-store.
              </Text>
            </View>

            {/* Right Basket Illustration inside Viewfinder Corners */}
            <View style={styles.heroRightCol}>
              <Text style={styles.sparkleTop}>✦</Text>
              <Text style={styles.sparkleBottom}>✦</Text>
              
              <View style={styles.viewfinderFrame}>
                {/* 4 Corner Markers */}
                <View style={[styles.cornerMarker, styles.cornerTL]} />
                <View style={[styles.cornerMarker, styles.cornerTR]} />
                <View style={[styles.cornerMarker, styles.cornerBL]} />
                <View style={[styles.cornerMarker, styles.cornerBR]} />

                <Image 
                  source={require('../../assets/images/basket.png')} 
                  style={styles.basketHeroImg} 
                />
              </View>
            </View>
          </LinearGradient>

          {/* 3. 5 Scan Options List */}
          <View style={styles.optionsList}>
            {/* 1. Scan a Bill / Receipt */}
            <TouchableOpacity
              style={styles.optionCard}
              onPress={() => router.push('/scan/bill')}
              activeOpacity={0.75}
            >
              <View style={[styles.optionIconSquircle, { backgroundColor: '#EAF5EE' }]}>
                <Receipt size={22} color="#164E33" />
              </View>

              <View style={styles.optionContentCol}>
                <View style={styles.titleWithBadgeRow}>
                  <Text style={styles.optionTitle}>Scan a Bill / Receipt</Text>
                  <View style={[styles.tagPill, { backgroundColor: '#EAF5EE' }]}>
                    <Text style={[styles.tagPillText, { color: '#164E33' }]}>Popular</Text>
                  </View>
                </View>
                <Text style={styles.optionSubtitle}>
                  Add groceries from your receipt into inventory automatically
                </Text>
              </View>

              <ChevronRight size={18} color="#9CA3AF" />
            </TouchableOpacity>

            {/* 2. Quick Kitchen Scan */}
            <TouchableOpacity
              style={styles.optionCard}
              onPress={() => router.push('/scan/kitchen')}
              activeOpacity={0.75}
            >
              <View style={[styles.optionIconSquircle, { backgroundColor: '#FFEDD5' }]}>
                <Camera size={22} color="#EA580C" />
              </View>

              <View style={styles.optionContentCol}>
                <View style={styles.titleWithBadgeRow}>
                  <Text style={styles.optionTitle}>Quick Kitchen Scan</Text>
                  <View style={[styles.tagPill, { backgroundColor: '#FFEDD5' }]}>
                    <Text style={[styles.tagPillText, { color: '#EA580C' }]}>Smart Diff</Text>
                  </View>
                </View>
                <Text style={styles.optionSubtitle}>
                  Take a photo of shelf/fridge to see what changed since last time
                </Text>
              </View>

              <ChevronRight size={18} color="#9CA3AF" />
            </TouchableOpacity>

            {/* 3. Scan While Shopping */}
            <TouchableOpacity
              style={styles.optionCard}
              onPress={() => router.push('/scan/buy-check')}
              activeOpacity={0.75}
            >
              <View style={[styles.optionIconSquircle, { backgroundColor: '#EFF6FF' }]}>
                <Zap size={22} color="#2563EB" />
              </View>

              <View style={styles.optionContentCol}>
                <View style={styles.titleWithBadgeRow}>
                  <Text style={styles.optionTitle}>Scan While Shopping</Text>
                  <View style={[styles.tagPill, { backgroundColor: '#EFF6FF' }]}>
                    <Text style={[styles.tagPillText, { color: '#2563EB' }]}>Prevents Waste</Text>
                  </View>
                </View>
                <Text style={styles.optionSubtitle}>
                  Check barcode in-store: BUY or DON'T BUY based on home stock
                </Text>
              </View>

              <ChevronRight size={18} color="#9CA3AF" />
            </TouchableOpacity>

            {/* 4. Scan Expiry Dates */}
            <TouchableOpacity
              style={styles.optionCard}
              onPress={() => router.push('/scan/expiry')}
              activeOpacity={0.75}
            >
              <View style={[styles.optionIconSquircle, { backgroundColor: '#FEE2E2' }]}>
                <Calendar size={22} color="#DC2626" />
              </View>

              <View style={styles.optionContentCol}>
                <Text style={styles.optionTitle}>Scan Expiry Dates</Text>
                <Text style={styles.optionSubtitle}>
                  Two-step wizard to quickly read expiry dates on added groceries
                </Text>
              </View>

              <ChevronRight size={18} color="#9CA3AF" />
            </TouchableOpacity>

            {/* 5. Scan Single Product */}
            <TouchableOpacity
              style={styles.optionCard}
              onPress={() => router.push('/scan/buy-check')}
              activeOpacity={0.75}
            >
              <View style={[styles.optionIconSquircle, { backgroundColor: '#EAF5EE' }]}>
                <Package size={22} color="#164E33" />
              </View>

              <View style={styles.optionContentCol}>
                <Text style={styles.optionTitle}>Scan Single Product</Text>
                <Text style={styles.optionSubtitle}>
                  Identify an item at home and update its quantity or expiry
                </Text>
              </View>

              <ChevronRight size={18} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          {/* 4. Bottom Privacy Banner */}
          <View style={styles.privacyBanner}>
            <View style={styles.shieldIconCircle}>
              <ShieldCheck size={18} color="#FFFFFF" />
            </View>

            <View style={styles.privacyTextCol}>
              <Text style={styles.privacyTitle}>Your privacy is our priority</Text>
              <Text style={styles.privacyDesc}>
                Image processing runs with on-device privacy. No cloud storage needed.
              </Text>
            </View>

            <View style={styles.shieldWatermark}>
              <Shield size={44} color="#D1E7DD" strokeWidth={1.2} />
            </View>
          </View>
        </ScrollView>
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
  heroCard: {
    borderRadius: 22,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#D1E7DD',
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    ...Shadows.sm,
  },
  heroLeftCol: {
    flex: 1,
    paddingRight: 6,
  },
  visionScannerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    alignSelf: 'flex-start',
    gap: 4,
    marginBottom: 8,
  },
  visionScannerText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#164E33',
  },
  heroTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#164E33',
    lineHeight: 22,
    marginBottom: 4,
  },
  heroDesc: {
    fontSize: 11.5,
    color: '#4B5563',
    lineHeight: 16,
  },
  heroRightCol: {
    width: 105,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  sparkleTop: {
    position: 'absolute',
    top: 4,
    left: -4,
    color: '#86EFAC',
    fontSize: 12,
  },
  sparkleBottom: {
    position: 'absolute',
    bottom: 6,
    right: 0,
    color: '#86EFAC',
    fontSize: 11,
  },
  viewfinderFrame: {
    width: 90,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  cornerMarker: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderColor: '#16A34A',
  },
  cornerTL: {
    top: 0,
    left: 0,
    borderTopWidth: 2,
    borderLeftWidth: 2,
  },
  cornerTR: {
    top: 0,
    right: 0,
    borderTopWidth: 2,
    borderRightWidth: 2,
  },
  cornerBL: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
  },
  cornerBR: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 2,
    borderRightWidth: 2,
  },
  basketHeroImg: {
    width: 82,
    height: 72,
    resizeMode: 'contain',
  },
  optionsList: {
    gap: 12,
    marginBottom: 16,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#ECEAE2',
    ...Shadows.sm,
  },
  optionIconSquircle: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  optionContentCol: {
    flex: 1,
    paddingRight: 6,
  },
  titleWithBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  optionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1D2421',
  },
  tagPill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  tagPillText: {
    fontSize: 9.5,
    fontWeight: '800',
  },
  optionSubtitle: {
    fontSize: 11.5,
    color: '#66716C',
    lineHeight: 15,
  },
  privacyBanner: {
    backgroundColor: '#F2FAF5',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2EFE7',
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  shieldIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#184833',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  privacyTextCol: {
    flex: 1,
    paddingRight: 32,
  },
  privacyTitle: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#164E33',
  },
  privacyDesc: {
    fontSize: 10.5,
    color: '#4B5563',
    marginTop: 2,
    lineHeight: 14,
  },
  shieldWatermark: {
    position: 'absolute',
    right: 10,
    opacity: 0.6,
  },
});
