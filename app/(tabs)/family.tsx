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
  Plus, 
  Mic, 
  Users, 
  Sparkles, 
  MoreVertical, 
  Filter, 
  ShoppingCart, 
  User, 
  Store,
  Check,
  ClipboardList,
  ShoppingBag,
  ArrowRight
} from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../../src/theme';
import { useHousehold } from '../../src/context/HouseholdContext';

export default function FamilyScreen() {
  const router = useRouter();
  const { familyRequests, updateRequestStatus } = useHousehold();
  const [selectedMember, setSelectedMember] = useState<string>('All');

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        {/* 1. Header */}
        <View style={styles.header}>
          <View>
            <View style={styles.titleRow}>
              <Text style={styles.title}>Our Home</Text>
              <Text style={{ fontSize: 20 }}>🏠</Text>
            </View>
            <Text style={styles.subtitle}>
              4 members in sync • <Text style={{ color: '#16A34A', fontWeight: '700' }}>4 active</Text> requests
            </Text>
          </View>

          <TouchableOpacity
            style={styles.addRequestBtn}
            onPress={() => router.push('/family/new-request')}
            activeOpacity={0.85}
          >
            <Plus size={16} color="#FFFFFF" strokeWidth={2.5} />
            <Text style={styles.addRequestBtnText}>Request</Text>
          </TouchableOpacity>
        </View>

        {/* 2. Family Member Avatars Carousel */}
        <View style={styles.membersRowContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            contentContainerStyle={styles.membersScroll}
          >
            {/* All */}
            <TouchableOpacity
              style={[styles.memberCard, selectedMember === 'All' ? styles.allCardActive : styles.memberCardInactive]}
              onPress={() => setSelectedMember('All')}
              activeOpacity={0.75}
            >
              <View style={[styles.avatarCircle, selectedMember === 'All' && { backgroundColor: 'transparent' }]}>
                <Users size={22} color={selectedMember === 'All' ? '#FFFFFF' : '#1D2421'} />
              </View>
              <Text style={[styles.memberName, selectedMember === 'All' && { color: '#FFFFFF', fontWeight: '700' }]}>
                All
              </Text>
            </TouchableOpacity>

            {/* Mom */}
            <TouchableOpacity
              style={[styles.memberCard, selectedMember === 'Mom' && styles.memberCardSelected]}
              onPress={() => setSelectedMember(selectedMember === 'Mom' ? 'All' : 'Mom')}
              activeOpacity={0.75}
            >
              <View style={styles.avatarWrapper}>
                <Image 
                  source={require('../../assets/images/mom_avatar.jpg')} 
                  style={styles.avatarImg}
                />
                <View style={styles.onlineGreenDot} />
              </View>
              <Text style={styles.memberName}>Mom</Text>
              <Text style={styles.memberSubname}>(Sunita)</Text>
              <View style={styles.activePill}>
                <View style={styles.activePillDot} />
                <Text style={styles.activePillText}>Active</Text>
              </View>
            </TouchableOpacity>

            {/* Harsh (You) */}
            <TouchableOpacity
              style={[styles.memberCard, selectedMember === 'Harsh' && styles.memberCardSelected]}
              onPress={() => setSelectedMember(selectedMember === 'Harsh' ? 'All' : 'Harsh')}
              activeOpacity={0.75}
            >
              <View style={styles.avatarWrapper}>
                <Image 
                  source={require('../../assets/images/Animated.png')} 
                  style={styles.avatarImg}
                />
                <View style={styles.onlineGreenDot} />
              </View>
              <Text style={styles.memberName}>Harsh (You)</Text>
              <View style={[styles.activePill, { marginTop: 14 }]}>
                <View style={styles.activePillDot} />
                <Text style={styles.activePillText}>Active</Text>
              </View>
            </TouchableOpacity>

            {/* Dad */}
            <TouchableOpacity
              style={[styles.memberCard, selectedMember === 'Dad' && styles.memberCardSelected]}
              onPress={() => setSelectedMember(selectedMember === 'Dad' ? 'All' : 'Dad')}
              activeOpacity={0.75}
            >
              <View style={styles.avatarWrapper}>
                <View style={[styles.avatarCircle, { backgroundColor: '#FDF1EB' }]}>
                  <Text style={{ fontSize: 26 }}>🧔</Text>
                </View>
              </View>
              <Text style={styles.memberName}>Dad</Text>
              <Text style={styles.memberSubname}>(Rajesh)</Text>
              <Text style={styles.lastActiveText}>15m ago</Text>
            </TouchableOpacity>

            {/* Ananya */}
            <TouchableOpacity
              style={[styles.memberCard, selectedMember === 'Ananya' && styles.memberCardSelected]}
              onPress={() => setSelectedMember(selectedMember === 'Ananya' ? 'All' : 'Ananya')}
              activeOpacity={0.75}
            >
              <View style={styles.avatarWrapper}>
                <View style={[styles.avatarCircle, { backgroundColor: '#FDF2F8' }]}>
                  <Text style={{ fontSize: 26 }}>👧</Text>
                </View>
              </View>
              <Text style={styles.memberName}>Ananya</Text>
              <Text style={styles.lastActiveText}>1h ago</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        <ScrollView
          style={styles.mainScrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* 3. Voice AI Banner */}
          <TouchableOpacity
            style={styles.voiceBanner}
            onPress={() => router.push('/family/new-request')}
            activeOpacity={0.85}
          >
            <View style={styles.voiceMicCircle}>
              <Mic size={20} color="#164E33" />
            </View>
            <View style={styles.voiceTextCol}>
              <Text style={styles.voiceTitle}>Add request with Voice AI</Text>
              <Text style={styles.voiceQuote}>“Mummy, D-Mart se Surf le aana”</Text>
            </View>
            <TouchableOpacity
              style={styles.speakNowBtn}
              onPress={() => router.push('/family/new-request')}
              activeOpacity={0.8}
            >
              <Text style={styles.speakNowBtnText}>Speak Now  🎙️|||</Text>
            </TouchableOpacity>
          </TouchableOpacity>

          {/* 4. Household Requests Header */}
          <View style={styles.sectionHeaderRow}>
            <View style={styles.sectionHeadingLeft}>
              <Text style={styles.sectionHeading}>Household Requests</Text>
              <View style={styles.pendingBadge}>
                <Text style={styles.pendingBadgeText}>4 Pending</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.filterButton} activeOpacity={0.7}>
              <Filter size={13} color="#26543F" />
              <Text style={styles.filterButtonText}>Filter</Text>
            </TouchableOpacity>
          </View>

          {/* 5. Request Cards */}
          {/* Request Card 1: Mom (Surf Excel) */}
          <View style={[styles.requestCard, { borderLeftColor: '#EA580C' }]}>
            <View style={styles.cardHeaderRow}>
              <View style={styles.cardHeaderLeft}>
                <Image 
                  source={require('../../assets/images/mom_avatar.jpg')} 
                  style={styles.reqAvatarSmall} 
                />
                <Text style={styles.reqByText}>Mom requested</Text>
              </View>
              <View style={styles.cardHeaderRight}>
                <Text style={styles.reqTimeText}>Yesterday, 6:40 PM</Text>
                <TouchableOpacity style={styles.moreIcon}>
                  <MoreVertical size={16} color="#66716C" />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.cardBodyRow}>
              <Image 
                source={require('../../assets/images/detergent_bottle.jpg')} 
                style={styles.reqThumbImg} 
              />
              <View style={styles.cardBodyContent}>
                <Text style={styles.reqItemTitle}>Surf Excel Matic Front Load 2kg</Text>
                <View style={styles.voiceBubble}>
                  <Text style={styles.voiceBubbleText}>
                    🎙️ “Harsh, D-Mart jaate waqt Surf Excel ka 2kg wala box zaroor le aana”
                  </Text>
                </View>

                <View style={styles.tagsAndActionsRow}>
                  <View style={styles.tagsGroup}>
                    <View style={styles.storeTag}>
                      <ShoppingCart size={11} color="#16A34A" />
                      <Text style={styles.storeTagText}>D-Mart</Text>
                    </View>
                    <View style={styles.assigneeTag}>
                      <User size={11} color="#9333EA" />
                      <Text style={styles.assigneeTagText}>For Harsh</Text>
                    </View>
                  </View>

                  <TouchableOpacity 
                    style={styles.gotItBtn}
                    onPress={() => updateRequestStatus('req-1', 'Bought')}
                    activeOpacity={0.7}
                  >
                    <Check size={13} color="#26543F" strokeWidth={2.5} />
                    <Text style={styles.gotItBtnText}>Got it</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>

          {/* Request Card 2: Mom (Good Day Biscuits) */}
          <View style={[styles.requestCard, { borderLeftColor: '#2563EB' }]}>
            <View style={styles.cardHeaderRow}>
              <View style={styles.cardHeaderLeft}>
                <Image 
                  source={require('../../assets/images/mom_avatar.jpg')} 
                  style={styles.reqAvatarSmall} 
                />
                <Text style={styles.reqByText}>Mom requested</Text>
              </View>
              <View style={styles.cardHeaderRight}>
                <Text style={styles.reqTimeText}>Yesterday, 6:42 PM</Text>
                <TouchableOpacity style={styles.moreIcon}>
                  <MoreVertical size={16} color="#66716C" />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.cardBodyRow}>
              <View style={styles.biscuitBox}>
                <Text style={{ fontSize: 26 }}>🍪</Text>
              </View>
              <View style={styles.cardBodyContent}>
                <Text style={styles.reqItemTitle}>Britannia Good Day Butter Biscuits</Text>
                <View style={styles.voiceBubble}>
                  <Text style={styles.voiceBubbleText}>
                    🎙️ “Aur chai ke liye Good Day ke do packet bhi”
                  </Text>
                </View>

                <View style={styles.tagsAndActionsRow}>
                  <View style={styles.tagsGroup}>
                    <View style={styles.storeTag}>
                      <ShoppingCart size={11} color="#16A34A" />
                      <Text style={styles.storeTagText}>D-Mart</Text>
                    </View>
                    <View style={styles.assigneeTag}>
                      <User size={11} color="#9333EA" />
                      <Text style={styles.assigneeTagText}>For Harsh</Text>
                    </View>
                  </View>

                  <TouchableOpacity 
                    style={styles.gotItBtn}
                    onPress={() => updateRequestStatus('req-2', 'Bought')}
                    activeOpacity={0.7}
                  >
                    <Check size={13} color="#26543F" strokeWidth={2.5} />
                    <Text style={styles.gotItBtnText}>Got it</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>

          {/* Request Card 3: Dad (Tata Coffee) */}
          <View style={[styles.requestCard, { borderLeftColor: '#16A34A' }]}>
            <View style={styles.cardHeaderRow}>
              <View style={styles.cardHeaderLeft}>
                <Text style={{ fontSize: 16 }}>🧔</Text>
                <Text style={styles.reqByText}>Dad requested</Text>
              </View>
              <View style={styles.cardHeaderRight}>
                <Text style={styles.reqTimeText}>Today, 7:15 AM</Text>
                <TouchableOpacity style={styles.moreIcon}>
                  <MoreVertical size={16} color="#66716C" />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.cardBodyRow}>
              <Image 
                source={require('../../assets/images/tea_bowl.jpg')} 
                style={styles.reqThumbImg} 
              />
              <View style={styles.cardBodyContent}>
                <Text style={styles.reqItemTitle}>Tata Coffee Grand 50g</Text>
                <View style={styles.voiceBubble}>
                  <Text style={styles.voiceBubbleText}>
                    🎙️ “Shaam ko aate waqt coffee ka naya pouch lete aana”
                  </Text>
                </View>

                <View style={styles.tagsAndActionsRow}>
                  <View style={styles.tagsGroup}>
                    <View style={styles.storeTag}>
                      <Store size={11} color="#16A34A" />
                      <Text style={styles.storeTagText}>Local Store</Text>
                    </View>
                    <View style={styles.assigneeTag}>
                      <User size={11} color="#9333EA" />
                      <Text style={styles.assigneeTagText}>For Harsh</Text>
                    </View>
                  </View>

                  <TouchableOpacity 
                    style={styles.gotItBtn}
                    onPress={() => updateRequestStatus('req-3', 'Bought')}
                    activeOpacity={0.7}
                  >
                    <Check size={13} color="#26543F" strokeWidth={2.5} />
                    <Text style={styles.gotItBtnText}>Got it</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>

          {/* Request Card 4: Harsh (Duracell Batteries) */}
          <View style={[styles.requestCard, { borderLeftColor: '#9333EA' }]}>
            <View style={styles.cardHeaderRow}>
              <View style={styles.cardHeaderLeft}>
                <Image 
                  source={require('../../assets/images/harsh_avatar.jpg')} 
                  style={styles.reqAvatarSmall} 
                />
                <Text style={styles.reqByText}>Harsh requested</Text>
              </View>
              <View style={styles.cardHeaderRight}>
                <Text style={styles.reqTimeText}>Today, 8:20 AM</Text>
                <TouchableOpacity style={styles.moreIcon}>
                  <MoreVertical size={16} color="#66716C" />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.cardBodyRow}>
              <View style={styles.biscuitBox}>
                <Text style={{ fontSize: 26 }}>🔋</Text>
              </View>
              <View style={styles.cardBodyContent}>
                <Text style={styles.reqItemTitle}>Duracell AAA Rechargeable Batteries (Pack of 2)</Text>
                <View style={styles.voiceBubble}>
                  <Text style={styles.voiceBubbleText}>
                    🎙️ “AC remote batteries”
                  </Text>
                </View>

                <View style={styles.tagsAndActionsRow}>
                  <View style={styles.tagsGroup}>
                    <View style={styles.storeTag}>
                      <ShoppingCart size={11} color="#16A34A" />
                      <Text style={styles.storeTagText}>D-Mart</Text>
                    </View>
                    <View style={styles.assigneeTag}>
                      <Users size={11} color="#9333EA" />
                      <Text style={styles.assigneeTagText}>For Everyone</Text>
                    </View>
                  </View>

                  <TouchableOpacity 
                    style={styles.gotItBtn}
                    onPress={() => updateRequestStatus('req-4', 'Bought')}
                    activeOpacity={0.7}
                  >
                    <Check size={13} color="#26543F" strokeWidth={2.5} />
                    <Text style={styles.gotItBtnText}>Got it</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>

          {/* 6. FLOATING BOTTOM SUMMARY BAR */}
          <View style={styles.bottomSummaryBar}>
            <View style={styles.summaryCol}>
              <View style={styles.summaryIconCircle}>
                <ClipboardList size={16} color="#26543F" />
              </View>
              <View style={{ marginLeft: 8 }}>
                <Text style={styles.summaryLabel}>Total Requests</Text>
                <Text style={styles.summaryBigValue}>4</Text>
                <Text style={styles.summarySub}>Pending</Text>
              </View>
            </View>

            <View style={styles.summaryCol}>
              <View style={styles.summaryIconCircle}>
                <ShoppingBag size={16} color="#26543F" />
              </View>
              <View style={{ marginLeft: 8 }}>
                <Text style={styles.summaryLabel}>Items to Buy</Text>
                <Text style={styles.summaryBigValue}>7</Text>
                <Text style={styles.summarySub}>Est. ₹2031</Text>
              </View>
            </View>

            <TouchableOpacity 
              style={styles.viewRequestsCtaBtn}
              onPress={() => router.push('/shopping')}
              activeOpacity={0.85}
            >
              <Text style={styles.viewRequestsCtaText}>View All Requests →</Text>
            </TouchableOpacity>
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
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1D2421',
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 12.5,
    color: '#66716C',
    marginTop: 2,
  },
  addRequestBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#26543F',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 22,
    gap: 5,
    ...Shadows.sm,
  },
  addRequestBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  membersRowContainer: {
    height: 106,
    marginBottom: 8,
  },
  membersScroll: {
    paddingHorizontal: 16,
    gap: 10,
    alignItems: 'center',
  },
  memberCard: {
    width: 80,
    height: 98,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ECEAE2',
    ...Shadows.sm,
  },
  allCardActive: {
    backgroundColor: '#26543F',
    borderColor: '#26543F',
    justifyContent: 'center',
    gap: 6,
  },
  memberCardInactive: {
    backgroundColor: '#FFFFFF',
  },
  memberCardSelected: {
    borderColor: '#26543F',
    backgroundColor: '#EAF3EE',
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: 4,
  },
  avatarImg: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  avatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  onlineGreenDot: {
    position: 'absolute',
    top: 0,
    right: -2,
    width: 9,
    height: 9,
    borderRadius: 4.5,
    backgroundColor: '#16A34A',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  memberName: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1D2421',
    textAlign: 'center',
  },
  memberSubname: {
    fontSize: 9.5,
    color: '#66716C',
    textAlign: 'center',
  },
  activePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 6,
    paddingVertical: 1.5,
    borderRadius: 8,
    gap: 3,
    marginTop: 2,
  },
  activePillDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#16A34A',
  },
  activePillText: {
    fontSize: 8.5,
    fontWeight: '700',
    color: '#16A34A',
  },
  lastActiveText: {
    fontSize: 9.5,
    color: '#66716C',
    marginTop: 4,
  },
  mainScrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  voiceBanner: {
    marginHorizontal: 16,
    backgroundColor: '#F4F9F6',
    borderRadius: 18,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2EFE7',
    marginBottom: 14,
  },
  voiceMicCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#26543F',
    justifyContent: 'center',
    alignItems: 'center',
  },
  voiceTextCol: {
    flex: 1,
    marginLeft: 10,
    marginRight: 6,
  },
  voiceTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1D2421',
  },
  voiceQuote: {
    fontSize: 11,
    color: '#66716C',
    fontStyle: 'italic',
    marginTop: 2,
  },
  speakNowBtn: {
    backgroundColor: '#26543F',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 18,
  },
  speakNowBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionHeadingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionHeading: {
    fontSize: 16.5,
    fontWeight: '700',
    color: '#1D2421',
  },
  pendingBadge: {
    backgroundColor: '#EAF3EE',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  pendingBadgeText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#26543F',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAF3EE',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    gap: 4,
  },
  filterButtonText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#26543F',
  },
  requestCard: {
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#ECEAE2',
    borderLeftWidth: 4,
    marginBottom: 12,
    ...Shadows.sm,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  reqAvatarSmall: {
    width: 22,
    height: 22,
    borderRadius: 11,
  },
  reqByText: {
    fontSize: 12,
    color: '#66716C',
    fontWeight: '500',
  },
  cardHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  reqTimeText: {
    fontSize: 11,
    color: '#94A3B8',
  },
  moreIcon: {
    padding: 2,
  },
  cardBodyRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  reqThumbImg: {
    width: 48,
    height: 56,
    resizeMode: 'contain',
    marginRight: 10,
  },
  biscuitBox: {
    width: 48,
    height: 56,
    borderRadius: 10,
    backgroundColor: '#F8FAF9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  cardBodyContent: {
    flex: 1,
  },
  reqItemTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1D2421',
  },
  voiceBubble: {
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    padding: 8,
    marginTop: 6,
    marginBottom: 8,
  },
  voiceBubbleText: {
    fontSize: 11,
    color: '#4B5563',
    lineHeight: 15,
    fontStyle: 'italic',
  },
  tagsAndActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tagsGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  storeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 6,
    paddingVertical: 2.5,
    borderRadius: 8,
    gap: 3,
  },
  storeTagText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#16A34A',
  },
  assigneeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3E8FF',
    paddingHorizontal: 6,
    paddingVertical: 2.5,
    borderRadius: 8,
    gap: 3,
  },
  assigneeTagText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#9333EA',
  },
  gotItBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAF3EE',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
    gap: 4,
  },
  gotItBtnText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#26543F',
  },
  bottomSummaryBar: {
    marginHorizontal: 16,
    backgroundColor: '#26543F',
    borderRadius: 20,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
    marginBottom: 20,
  },
  summaryCol: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#EAF3EE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 9.5,
    color: '#D1E7DD',
  },
  summaryBigValue: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  summarySub: {
    fontSize: 9.5,
    color: '#D1E7DD',
  },
  viewRequestsCtaBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
  },
  viewRequestsCtaText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
