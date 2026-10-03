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
import { 
  ArrowLeft, 
  Settings, 
  Check, 
  AlertTriangle, 
  Milk, 
  Users, 
  ShoppingCart, 
  Lightbulb, 
  ShieldCheck, 
  ChevronRight, 
  Clock, 
  Calendar,
  ClipboardList
} from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../src/theme';
import { useHousehold } from '../src/context/HouseholdContext';

type NotifFilter = 'All' | 'Alerts' | 'Updates' | 'Shopping' | 'Tips';

const FILTER_TABS: { label: NotifFilter; icon?: any; iconColor?: string }[] = [
  { label: 'All', icon: ClipboardList },
  { label: 'Alerts', icon: AlertTriangle, iconColor: '#DC2626' },
  { label: 'Updates', icon: ShieldCheck, iconColor: '#16A34A' },
  { label: 'Shopping', icon: ShoppingCart, iconColor: '#2563EB' },
  { label: 'Tips', icon: Lightbulb, iconColor: '#EA580C' },
];

export default function NotificationCenterScreen() {
  const router = useRouter();
  const { 
    notifications, 
    markNotificationRead, 
    markAllNotificationsRead 
  } = useHousehold();

  const [activeFilter, setActiveFilter] = useState<NotifFilter>('All');
  const [unreadItems, setUnreadItems] = useState<Record<string, boolean>>({
    'notif-1': true,
    'notif-2': true,
    'notif-3': true,
    'notif-4': true,
    'notif-5': true,
  });

  const unreadCount = Object.values(unreadItems).filter(Boolean).length;

  const handleMarkAllRead = () => {
    setUnreadItems({});
    markAllNotificationsRead();
  };

  const handlePressCard = (id: string, route?: string) => {
    setUnreadItems((prev) => ({ ...prev, [id]: false }));
    markNotificationRead(id);
    if (route) {
      router.push(route as any);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        {/* 1. Header */}
        <View style={styles.header}>
          <View style={styles.headerLeftGroup}>
            <TouchableOpacity 
              style={styles.circleBtn} 
              onPress={() => router.back()}
              activeOpacity={0.7}
            >
              <ArrowLeft size={18} color="#1D2421" />
            </TouchableOpacity>

            <View style={styles.headerTitleCol}>
              <Text style={styles.headerTitle}>Notifications</Text>
              <Text style={styles.headerSubtitle}>
                <Text style={{ color: '#16A34A', fontWeight: '700' }}>{unreadCount} unread</Text> household updates
              </Text>
            </View>
          </View>

          <View style={styles.headerRightActions}>
            <TouchableOpacity 
              style={styles.readAllBtn}
              onPress={handleMarkAllRead}
              activeOpacity={0.75}
            >
              <Check size={13} color="#1D2421" strokeWidth={2.5} />
              <Text style={styles.readAllBtnText}>Read All</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.circleBtn}
              onPress={() => router.push('/profile')}
              activeOpacity={0.7}
            >
              <Settings size={18} color="#26543F" />
            </TouchableOpacity>
          </View>
        </View>

        {/* 2. Filter Pills Carousel */}
        <View style={styles.filterPillsContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            contentContainerStyle={styles.filterPillsScroll}
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.label;
              const IconComp = tab.icon;
              return (
                <TouchableOpacity
                  key={tab.label}
                  style={[styles.filterPill, isSelected && styles.filterPillActive]}
                  onPress={() => setActiveFilter(tab.label)}
                  activeOpacity={0.75}
                >
                  {IconComp && (
                    <IconComp 
                      size={14} 
                      color={isSelected ? '#FFFFFF' : (tab.iconColor || '#1D2421')} 
                    />
                  )}
                  <Text style={[styles.filterPillText, isSelected && styles.filterPillTextActive]}>
                    {tab.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <ScrollView
          style={styles.mainScroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* 3. Notification Cards List */}
          {/* Card 1: Alert (Cheese) */}
          {(activeFilter === 'All' || activeFilter === 'Alerts') && (
            <TouchableOpacity
              style={[styles.notifCard, { borderLeftColor: '#DC2626' }]}
              onPress={() => handlePressCard('notif-1', '/today-brief')}
              activeOpacity={0.8}
            >
              <View style={[styles.notifIconCircle, { backgroundColor: '#FEE2E2' }]}>
                <AlertTriangle size={22} color="#DC2626" />
              </View>

              <View style={styles.notifContentCol}>
                <View style={styles.tagBadgeRow}>
                  <View style={[styles.categoryTagPill, { backgroundColor: '#FEE2E2' }]}>
                    <Text style={[styles.categoryTagText, { color: '#DC2626' }]}>ALERT</Text>
                  </View>
                </View>

                <Text style={styles.notifCardTitle}>Cheese expires tomorrow</Text>
                <Text style={styles.notifCardDesc}>
                  Amul Cheese Block expires on Aug 21. Plan to use it tonight for dinner.
                </Text>

                <View style={styles.timestampRow}>
                  <Clock size={11} color="#DC2626" />
                  <Text style={[styles.timestampText, { color: '#DC2626' }]}>10m ago</Text>
                </View>
              </View>

              <View style={styles.notifRightCol}>
                {unreadItems['notif-1'] && <View style={styles.unreadGreenDot} />}
                <ChevronRight size={18} color="#66716C" />
              </View>
            </TouchableOpacity>
          )}

          {/* Card 2: Update (Milk) */}
          {(activeFilter === 'All' || activeFilter === 'Updates') && (
            <TouchableOpacity
              style={[styles.notifCard, { borderLeftColor: '#EA580C' }]}
              onPress={() => handlePressCard('notif-2', '/inventory')}
              activeOpacity={0.8}
            >
              <View style={[styles.notifIconCircle, { backgroundColor: '#FFEDD5' }]}>
                <Text style={{ fontSize: 22 }}>🥛</Text>
              </View>

              <View style={styles.notifContentCol}>
                <View style={styles.tagBadgeRow}>
                  <View style={[styles.categoryTagPill, { backgroundColor: '#FFEDD5' }]}>
                    <Text style={[styles.categoryTagText, { color: '#EA580C' }]}>UPDATE</Text>
                  </View>
                </View>

                <Text style={styles.notifCardTitle}>Milk is running low</Text>
                <Text style={styles.notifCardDesc}>
                  Only 1 packet (500ml) left. Added to your must-buy shopping list.
                </Text>

                <View style={styles.timestampRow}>
                  <Clock size={11} color="#EA580C" />
                  <Text style={[styles.timestampText, { color: '#EA580C' }]}>45m ago</Text>
                </View>
              </View>

              <View style={styles.notifRightCol}>
                {unreadItems['notif-2'] && <View style={styles.unreadGreenDot} />}
                <ChevronRight size={18} color="#66716C" />
              </View>
            </TouchableOpacity>
          )}

          {/* Card 3: Family (Mom) */}
          {(activeFilter === 'All' || activeFilter === 'Alerts' || activeFilter === 'Updates') && (
            <TouchableOpacity
              style={[styles.notifCard, { borderLeftColor: '#EC4899' }]}
              onPress={() => handlePressCard('notif-3', '/(tabs)/family')}
              activeOpacity={0.8}
            >
              <View style={[styles.notifIconCircle, { backgroundColor: '#FCE7F3' }]}>
                <Users size={20} color="#DB2777" />
              </View>

              <View style={styles.notifContentCol}>
                <View style={styles.tagBadgeRow}>
                  <View style={[styles.categoryTagPill, { backgroundColor: '#FCE7F3' }]}>
                    <Text style={[styles.categoryTagText, { color: '#DB2777' }]}>FAMILY</Text>
                  </View>
                </View>

                <Text style={styles.notifCardTitle}>Mom added 2 items to D-Mart list</Text>
                <Text style={styles.notifCardDesc}>
                  Surf Excel Matic 2kg and Good Day Biscuits assigned to you.
                </Text>

                <View style={styles.timestampRow}>
                  <Calendar size={11} color="#DB2777" />
                  <Text style={[styles.timestampText, { color: '#DB2777' }]}>Yesterday</Text>
                </View>
              </View>

              <View style={styles.notifRightCol}>
                {unreadItems['notif-3'] && <View style={styles.unreadGreenDot} />}
                <ChevronRight size={18} color="#66716C" />
              </View>
            </TouchableOpacity>
          )}

          {/* Card 4: Shopping (D-Mart Trip) */}
          {(activeFilter === 'All' || activeFilter === 'Shopping') && (
            <TouchableOpacity
              style={[styles.notifCard, { borderLeftColor: '#16A34A' }]}
              onPress={() => handlePressCard('notif-4', '/(tabs)/shopping')}
              activeOpacity={0.8}
            >
              <View style={[styles.notifIconCircle, { backgroundColor: '#DCFCE7' }]}>
                <ShoppingCart size={20} color="#16A34A" />
              </View>

              <View style={styles.notifContentCol}>
                <View style={styles.tagBadgeRow}>
                  <View style={[styles.categoryTagPill, { backgroundColor: '#DCFCE7' }]}>
                    <Text style={[styles.categoryTagText, { color: '#16A34A' }]}>SHOPPING</Text>
                  </View>
                </View>

                <Text style={styles.notifCardTitle}>D-Mart shopping trip recommended</Text>
                <Text style={styles.notifCardDesc}>
                  7 items are queued across household needs, totaling ~₹1,240.
                </Text>

                <View style={styles.timestampRow}>
                  <Calendar size={11} color="#16A34A" />
                  <Text style={[styles.timestampText, { color: '#16A34A' }]}>Yesterday</Text>
                </View>
              </View>

              <View style={styles.notifRightCol}>
                {unreadItems['notif-4'] && <View style={styles.unreadGreenDot} />}
                <ChevronRight size={18} color="#66716C" />
              </View>
            </TouchableOpacity>
          )}

          {/* Card 5: Smart Tip (Skip Ketchup) */}
          {(activeFilter === 'All' || activeFilter === 'Tips') && (
            <TouchableOpacity
              style={[styles.notifCard, { borderLeftColor: '#F97316' }]}
              onPress={() => handlePressCard('notif-5', '/today-brief')}
              activeOpacity={0.8}
            >
              <View style={[styles.notifIconCircle, { backgroundColor: '#FFEDD5' }]}>
                <Lightbulb size={20} color="#EA580C" />
              </View>

              <View style={styles.notifContentCol}>
                <View style={styles.tagBadgeRow}>
                  <View style={[styles.categoryTagPill, { backgroundColor: '#FFEDD5' }]}>
                    <Text style={[styles.categoryTagText, { color: '#EA580C' }]}>SMART TIP</Text>
                  </View>
                </View>

                <Text style={styles.notifCardTitle}>Smart Tip: Skip Ketchup</Text>
                <Text style={styles.notifCardDesc}>
                  You already have 2 bottles in stock. Skipping saves ₹145.
                </Text>

                <View style={styles.timestampRow}>
                  <Clock size={11} color="#EA580C" />
                  <Text style={[styles.timestampText, { color: '#EA580C' }]}>2 days ago</Text>
                </View>
              </View>

              <View style={styles.notifRightCol}>
                {unreadItems['notif-5'] && <View style={styles.unreadGreenDot} />}
                <ChevronRight size={18} color="#66716C" />
              </View>
            </TouchableOpacity>
          )}

          {/* 4. Bottom Sustainability Motivation Card */}
          <View style={styles.motivationCard}>
            <View style={styles.motivationShieldCircle}>
              <ShieldCheck size={20} color="#FFFFFF" />
            </View>

            <View style={styles.motivationTextCol}>
              <Text style={styles.motivationTitle}>Stay updated, waste less 🌱</Text>
              <Text style={styles.motivationSubtitle}>
                We'll keep you informed about what matters most for your home.
              </Text>
            </View>

            <Image 
              source={require('../assets/images/basket.png')} 
              style={styles.motivationBasketImg} 
            />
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
  headerLeftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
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
  },
  headerTitleCol: {
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1D2421',
    letterSpacing: -0.2,
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#66716C',
    marginTop: 1,
  },
  headerRightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  readAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#ECEAE2',
    gap: 5,
  },
  readAllBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1D2421',
  },
  filterPillsContainer: {
    height: 44,
    marginBottom: 8,
  },
  filterPillsScroll: {
    paddingHorizontal: 16,
    gap: 8,
    alignItems: 'center',
  },
  filterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 6,
    flexShrink: 0,
  },
  filterPillActive: {
    backgroundColor: '#26543F',
    borderColor: '#26543F',
  },
  filterPillText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#1D2421',
    includeFontPadding: false,
  },
  filterPillTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  mainScroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 40,
  },
  notifCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#ECEAE2',
    borderLeftWidth: 4,
    marginBottom: 12,
    ...Shadows.sm,
  },
  notifIconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  notifContentCol: {
    flex: 1,
  },
  tagBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  categoryTagPill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  categoryTagText: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  notifCardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1D2421',
  },
  notifCardDesc: {
    fontSize: 11.5,
    color: '#66716C',
    marginTop: 2,
    lineHeight: 16,
  },
  timestampRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  timestampText: {
    fontSize: 10.5,
    fontWeight: '600',
  },
  notifRightCol: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 46,
    paddingLeft: 6,
  },
  unreadGreenDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#16A34A',
    marginTop: 2,
  },
  motivationCard: {
    backgroundColor: '#F2FAF5',
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2EFE7',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 20,
    position: 'relative',
    overflow: 'hidden',
    minHeight: 74,
  },
  motivationShieldCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#184833',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  motivationTextCol: {
    flex: 1,
    paddingRight: 72,
  },
  motivationTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1D2421',
  },
  motivationSubtitle: {
    fontSize: 11,
    color: '#66716C',
    marginTop: 2,
    lineHeight: 16,
  },
  motivationBasketImg: {
    position: 'absolute',
    right: 4,
    bottom: 2,
    width: 68,
    height: 60,
    resizeMode: 'contain',
  },
});
