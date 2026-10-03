import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Switch,
  Image 
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  ArrowLeft,
  Mail,
  Home, 
  Users, 
  Brain, 
  ShieldCheck, 
  RefreshCw, 
  Calendar, 
  ChevronRight,
  Clock,
  AlertTriangle,
  Sparkles,
  Cpu,
  Package,
  ShoppingCart,
  DollarSign,
  Play,
  RotateCcw,
  Plus,
  Crown
} from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../src/theme';
import { useHousehold } from '../src/context/HouseholdContext';

export default function ProfileScreen() {
  const router = useRouter();
  const { familyMembers, resetToMockData, inventory, shoppingList, familyRequests } = useHousehold();

  // Screen Mock Toggles
  const [expiryAlerts, setExpiryAlerts] = useState(true);
  const [lowStockAlerts, setLowStockAlerts] = useState(true);
  const [familyAlerts, setFamilyAlerts] = useState(true);
  const [monthlyReminders, setMonthlyReminders] = useState(true);
  const [aiInsights, setAiInsights] = useState(true);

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
            <Text style={styles.headerTitle}>Household Settings</Text>
            <Text style={styles.headerSubtitle}>GharLoop AI Memory Configuration</Text>
          </View>

          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          style={styles.mainScroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* 2. Hero Profile Card (Matches Photo 1) */}
          <TouchableOpacity 
            style={styles.heroProfileCard}
            onPress={() => router.push('/(tabs)/family')}
            activeOpacity={0.85}
          >
            <View style={styles.avatarCircleFrame}>
              <Image 
                source={require('../assets/images/Animated.png')} 
                style={styles.avatarImg} 
              />
            </View>

            <View style={styles.heroTextCol}>
              <View style={styles.nameRow}>
                <Text style={styles.userName}>Harsh Shirke</Text>
                <View style={styles.adminPill}>
                  <Text style={styles.adminPillText}>Admin</Text>
                </View>
              </View>

              <View style={styles.detailRow}>
                <Mail size={12} color="#66716C" />
                <Text style={styles.detailText}>harsh.shirke@example.com</Text>
              </View>

              <View style={styles.detailRow}>
                <Crown size={12} color="#66716C" />
                <Text style={styles.detailText}>Primary Grocery Manager</Text>
              </View>
            </View>

            <ChevronRight size={18} color="#1D2421" />

            {/* Decorative soft leaf background accent */}
            <Text style={styles.decorLeaf}>🌿</Text>
          </TouchableOpacity>

          {/* 3. Household Members Quick Strip */}
          <View style={styles.section}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>HOUSEHOLD MEMBERS</Text>
              <TouchableOpacity onPress={() => router.push('/(tabs)/family')}>
                <Text style={styles.seeAllText}>Manage →</Text>
              </TouchableOpacity>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.membersRow}>
              {/* Harsh */}
              <View style={styles.memberMiniCard}>
                <View style={[styles.memberMiniAvatar, { borderColor: '#16A34A' }]}>
                  <Image source={require('../assets/images/Animated.png')} style={styles.miniAvatarImg} />
                </View>
                <Text style={styles.memberMiniName}>Harsh (You)</Text>
                <Text style={styles.memberMiniRole}>Manager</Text>
              </View>

              {/* Mom */}
              <View style={styles.memberMiniCard}>
                <View style={styles.memberMiniAvatar}>
                  <Image source={require('../assets/images/mom_avatar.jpg')} style={styles.miniAvatarImg} />
                </View>
                <Text style={styles.memberMiniName}>Mom</Text>
                <Text style={styles.memberMiniRole}>Sunita</Text>
              </View>

              {/* Dad */}
              <View style={styles.memberMiniCard}>
                <View style={[styles.memberMiniAvatar, { backgroundColor: '#FDF1EB' }]}>
                  <Text style={{ fontSize: 20 }}>🧔</Text>
                </View>
                <Text style={styles.memberMiniName}>Dad</Text>
                <Text style={styles.memberMiniRole}>Rajesh</Text>
              </View>

              {/* Ananya */}
              <View style={styles.memberMiniCard}>
                <View style={[styles.memberMiniAvatar, { backgroundColor: '#F3E8FF' }]}>
                  <Text style={{ fontSize: 20 }}>👧</Text>
                </View>
                <Text style={styles.memberMiniName}>Ananya</Text>
                <Text style={styles.memberMiniRole}>Daughter</Text>
              </View>
            </ScrollView>
          </View>

          {/* 4. Intelligent Systems Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>INTELLIGENT SYSTEMS</Text>
            
            <View style={styles.systemsContainer}>
              {/* Today's Household Brief */}
              <TouchableOpacity
                style={styles.systemRow}
                onPress={() => router.push('/today-brief')}
                activeOpacity={0.7}
              >
                <View style={[styles.systemIconCircle, { backgroundColor: '#EAF5EE' }]}>
                  <Cpu size={18} color="#16A34A" />
                </View>
                <View style={styles.systemTextCol}>
                  <Text style={styles.systemTitle}>Today's Household Brief</Text>
                  <Text style={styles.systemSubtitle}>Actionable AI intelligence & rationale</Text>
                </View>
                <View style={styles.actionPill}>
                  <Text style={styles.actionPillText}>3 Actions</Text>
                </View>
                <ChevronRight size={16} color="#9CA3AF" />
              </TouchableOpacity>

              {/* Smart Insights & Savings */}
              <TouchableOpacity
                style={styles.systemRow}
                onPress={() => router.push('/smart-insights')}
                activeOpacity={0.7}
              >
                <View style={[styles.systemIconCircle, { backgroundColor: '#FEF3C7' }]}>
                  <Brain size={18} color="#D97706" />
                </View>
                <View style={styles.systemTextCol}>
                  <Text style={styles.systemTitle}>Smart Insights & Savings</Text>
                  <Text style={styles.systemSubtitle}>Consumption habits, cycle predictions</Text>
                </View>
                <View style={[styles.actionPill, { backgroundColor: '#FEF3C7' }]}>
                  <Text style={[styles.actionPillText, { color: '#B45309' }]}>Save ₹145</Text>
                </View>
                <ChevronRight size={16} color="#9CA3AF" />
              </TouchableOpacity>

              {/* Household Memory Timeline */}
              <TouchableOpacity
                style={styles.systemRow}
                onPress={() => router.push('/memory')}
                activeOpacity={0.7}
              >
                <View style={[styles.systemIconCircle, { backgroundColor: '#EFF6FF' }]}>
                  <Calendar size={18} color="#2563EB" />
                </View>
                <View style={styles.systemTextCol}>
                  <Text style={styles.systemTitle}>Household Memory Timeline</Text>
                  <Text style={styles.systemSubtitle}>Log of all purchases, burns & events</Text>
                </View>
                <View style={[styles.actionPill, { backgroundColor: '#EFF6FF' }]}>
                  <Text style={[styles.actionPillText, { color: '#1D4ED8' }]}>42 Logs</Text>
                </View>
                <ChevronRight size={16} color="#9CA3AF" />
              </TouchableOpacity>

              {/* Monthly Essentials Schedule */}
              <TouchableOpacity
                style={[styles.systemRow, { borderBottomWidth: 0 }]}
                onPress={() => router.push('/monthly-essentials')}
                activeOpacity={0.7}
              >
                <View style={[styles.systemIconCircle, { backgroundColor: '#F3E8FF' }]}>
                  <RefreshCw size={18} color="#9333EA" />
                </View>
                <View style={styles.systemTextCol}>
                  <Text style={styles.systemTitle}>Monthly Essentials Schedule</Text>
                  <Text style={styles.systemSubtitle}>Atta, Rice, Dal & recurring cycles</Text>
                </View>
                <View style={[styles.actionPill, { backgroundColor: '#F3E8FF' }]}>
                  <Text style={[styles.actionPillText, { color: '#7E22CE' }]}>Cycles</Text>
                </View>
                <ChevronRight size={16} color="#9CA3AF" />
              </TouchableOpacity>
            </View>
          </View>

          {/* 5. Notification Preferences Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>NOTIFICATION PREFERENCES</Text>
            
            <View style={styles.togglesContainer}>
              {/* Expiry Alerts */}
              <View style={styles.toggleRow}>
                <View style={[styles.toggleIconCircle, { backgroundColor: '#FEE2E2' }]}>
                  <Clock size={16} color="#DC2626" />
                </View>
                <View style={styles.toggleTextCol}>
                  <Text style={styles.toggleTitle}>Expiry Alerts</Text>
                  <Text style={styles.toggleSubtitle}>Notify 1–2 days before food expires</Text>
                </View>
                <Switch
                  value={expiryAlerts}
                  onValueChange={setExpiryAlerts}
                  trackColor={{ false: '#E5E7EB', true: '#26543F' }}
                  thumbColor="#FFFFFF"
                />
              </View>

              {/* Low Stock Alerts */}
              <View style={styles.toggleRow}>
                <View style={[styles.toggleIconCircle, { backgroundColor: '#FFEDD5' }]}>
                  <AlertTriangle size={16} color="#EA580C" />
                </View>
                <View style={styles.toggleTextCol}>
                  <Text style={styles.toggleTitle}>Low Stock Alerts</Text>
                  <Text style={styles.toggleSubtitle}>Alert when staples hit bottom 25%</Text>
                </View>
                <Switch
                  value={lowStockAlerts}
                  onValueChange={setLowStockAlerts}
                  trackColor={{ false: '#E5E7EB', true: '#26543F' }}
                  thumbColor="#FFFFFF"
                />
              </View>

              {/* Family Requests */}
              <View style={styles.toggleRow}>
                <View style={[styles.toggleIconCircle, { backgroundColor: '#FCE7F3' }]}>
                  <Users size={16} color="#DB2777" />
                </View>
                <View style={styles.toggleTextCol}>
                  <Text style={styles.toggleTitle}>Family Requests</Text>
                  <Text style={styles.toggleSubtitle}>Instant update when a member adds an item</Text>
                </View>
                <Switch
                  value={familyAlerts}
                  onValueChange={setFamilyAlerts}
                  trackColor={{ false: '#E5E7EB', true: '#26543F' }}
                  thumbColor="#FFFFFF"
                />
              </View>

              {/* Monthly Shopping Reminders */}
              <View style={styles.toggleRow}>
                <View style={[styles.toggleIconCircle, { backgroundColor: '#EFF6FF' }]}>
                  <Calendar size={16} color="#2563EB" />
                </View>
                <View style={styles.toggleTextCol}>
                  <Text style={styles.toggleTitle}>Monthly Shopping Reminders</Text>
                  <Text style={styles.toggleSubtitle}>Alert on recurring essential restock dates</Text>
                </View>
                <Switch
                  value={monthlyReminders}
                  onValueChange={setMonthlyReminders}
                  trackColor={{ false: '#E5E7EB', true: '#26543F' }}
                  thumbColor="#FFFFFF"
                />
              </View>

              {/* AI Insights & Don't Buy Alerts */}
              <View style={[styles.toggleRow, { borderBottomWidth: 0 }]}>
                <View style={[styles.toggleIconCircle, { backgroundColor: '#EAF5EE' }]}>
                  <Sparkles size={16} color="#16A34A" />
                </View>
                <View style={styles.toggleTextCol}>
                  <Text style={styles.toggleTitle}>AI Insights & Don't Buy Alerts</Text>
                  <Text style={styles.toggleSubtitle}>Predictive tips to avoid duplicate purchases</Text>
                </View>
                <Switch
                  value={aiInsights}
                  onValueChange={setAiInsights}
                  trackColor={{ false: '#E5E7EB', true: '#26543F' }}
                  thumbColor="#FFFFFF"
                />
              </View>
            </View>
          </View>

          {/* 6. Hackathon Demo Controls */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>HACKATHON DEMO CONTROLS</Text>
            
            <View style={styles.demoCard}>
              <Text style={styles.demoNote}>
                Use these shortcuts during judging presentation to test onboarding or reset local inventory.
              </Text>

              <TouchableOpacity
                style={styles.onboardBtn}
                onPress={() => router.push('/onboarding')}
                activeOpacity={0.8}
              >
                <Play size={14} color="#26543F" fill="#26543F" />
                <Text style={styles.onboardBtnText}>Restart Onboarding Walkthrough</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.resetSeedBtn}
                onPress={resetToMockData}
                activeOpacity={0.85}
              >
                <RotateCcw size={14} color="#FFFFFF" />
                <Text style={styles.resetSeedBtnText}>Reset Prototype to Initial Seed Data</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* 7. Footer Branding Showcase Card */}
          <View style={styles.aboutCard}>
            <Image 
              source={require('../assets/images/GharLoop_Logo.png')} 
              style={styles.aboutLogoImg} 
            />

            <Text style={styles.aboutTagline}>Your home. Always in sync. 🌱</Text>

            <View style={styles.hackathonPill}>
              <Text style={{ fontSize: 11 }}>🏆</Text>
              <Text style={styles.hackathonPillText}>Built for iQOO Hackathon 2026</Text>
            </View>

            <Text style={styles.aboutVersion}>
              Version 1.0.0
            </Text>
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
  mainScroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 40,
  },
  heroProfileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: '#ECEAE2',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    position: 'relative',
    overflow: 'hidden',
    ...Shadows.sm,
  },
  avatarCircleFrame: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F0FDF4',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
    overflow: 'hidden',
  },
  avatarImg: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  heroTextCol: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  userName: {
    fontSize: 17,
    fontWeight: '800',
    color: '#1D2421',
  },
  adminPill: {
    backgroundColor: '#EAF5EE',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  adminPillText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#16A34A',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 3,
  },
  detailText: {
    fontSize: 12,
    color: '#66716C',
  },
  decorLeaf: {
    position: 'absolute',
    right: -4,
    bottom: -10,
    fontSize: 48,
    opacity: 0.12,
  },
  section: {
    marginBottom: 18,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: '#66716C',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  seeAllText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#16A34A',
  },
  membersRow: {
    gap: 10,
    paddingRight: 8,
  },
  memberMiniCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 10,
    alignItems: 'center',
    width: 80,
    borderWidth: 1,
    borderColor: '#ECEAE2',
    ...Shadows.sm,
  },
  memberMiniAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#ECEAE2',
    overflow: 'hidden',
    marginBottom: 6,
  },
  miniAvatarImg: {
    width: 44,
    height: 44,
  },
  memberMiniName: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1D2421',
  },
  memberMiniRole: {
    fontSize: 9.5,
    color: '#66716C',
    marginTop: 1,
  },
  systemsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#ECEAE2',
    overflow: 'hidden',
    ...Shadows.sm,
  },
  systemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  systemIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  systemTextCol: {
    flex: 1,
  },
  systemTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1D2421',
  },
  systemSubtitle: {
    fontSize: 11,
    color: '#66716C',
    marginTop: 2,
  },
  actionPill: {
    backgroundColor: '#EAF5EE',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    marginRight: 6,
  },
  actionPillText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#16A34A',
  },
  togglesContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#ECEAE2',
    overflow: 'hidden',
    ...Shadows.sm,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  toggleIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  toggleTextCol: {
    flex: 1,
    paddingRight: 10,
  },
  toggleTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1D2421',
  },
  toggleSubtitle: {
    fontSize: 11,
    color: '#66716C',
    marginTop: 2,
  },
  demoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#ECEAE2',
    ...Shadows.sm,
  },
  demoNote: {
    fontSize: 11.5,
    color: '#66716C',
    marginBottom: 12,
    lineHeight: 16,
  },
  onboardBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 11,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#26543F',
    gap: 6,
    marginBottom: 8,
  },
  onboardBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#26543F',
  },
  resetSeedBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#DC2626',
    paddingVertical: 11,
    borderRadius: 14,
    gap: 6,
  },
  resetSeedBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  aboutCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 18,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#ECEAE2',
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 30,
    ...Shadows.sm,
  },
  aboutLogoImg: {
    width: 150,
    height: 40,
    resizeMode: 'contain',
    marginBottom: 6,
  },
  aboutTagline: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#26543F',
    marginBottom: 10,
  },
  hackathonPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 5,
    marginBottom: 8,
  },
  hackathonPillText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#B45309',
  },
  aboutVersion: {
    fontSize: 10.5,
    color: '#9CA3AF',
  },
});
