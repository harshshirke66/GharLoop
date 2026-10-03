import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  Image 
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  Plus, 
  Zap, 
  Settings, 
  ShieldAlert, 
  ShieldCheck, 
  ShoppingCart, 
  MoreVertical,
  Wallet,
  FileText,
  ArrowRight,
  ClipboardList,
  Rocket,
  Grid,
  Check
} from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../../src/theme';
import { useHousehold } from '../../src/context/HouseholdContext';
import { StoreType } from '../../src/types';

type StoreTab = 'All' | 'D-Mart' | 'Blinkit' | 'Zepto' | 'More';

export default function ShoppingScreen() {
  const router = useRouter();
  const { 
    shoppingList, 
    selectedStore, 
    setSelectedStore, 
    addShoppingItem,
    toggleShoppingItemBought 
  } = useHousehold();

  const [activeStoreTab, setActiveStoreTab] = useState<StoreTab>('D-Mart');
  const [newItemText, setNewItemText] = useState('');

  const handleQuickAdd = () => {
    if (!newItemText.trim()) return;
    addShoppingItem({
      name: newItemText.trim(),
      quantity: 1,
      displayQuantity: '1 unit',
      store: activeStoreTab === 'All' || activeStoreTab === 'More' ? 'D-Mart' : (activeStoreTab as StoreType),
      priceEst: 85,
      priority: 'MUST_BUY',
    });
    setNewItemText('');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        {/* 1. Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Shopping List</Text>
            <Text style={styles.subtitle}>7 items to buy • Est. ₹2031</Text>
          </View>
          <TouchableOpacity
            style={styles.settingsBtn}
            onPress={() => router.push('/profile')}
            accessibilityLabel="Settings"
            activeOpacity={0.7}
          >
            <Settings size={20} color="#26543F" />
          </TouchableOpacity>
        </View>

        {/* 2. Store Switcher Pills */}
        <View style={styles.storePillsContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            contentContainerStyle={styles.storePillsScroll}
          >
            {/* All */}
            <TouchableOpacity
              style={[styles.storePill, activeStoreTab === 'All' && styles.storePillActive]}
              onPress={() => { setActiveStoreTab('All'); setSelectedStore('All'); }}
              activeOpacity={0.75}
            >
              <ClipboardList size={14} color={activeStoreTab === 'All' ? '#FFFFFF' : '#1D2421'} />
              <Text style={[styles.storePillText, activeStoreTab === 'All' && styles.storePillTextActive]}>
                All
              </Text>
            </TouchableOpacity>

            {/* D-Mart */}
            <TouchableOpacity
              style={[styles.storePill, activeStoreTab === 'D-Mart' && styles.storePillActive]}
              onPress={() => { setActiveStoreTab('D-Mart'); setSelectedStore('D-Mart'); }}
              activeOpacity={0.75}
            >
              <ShoppingCart size={14} color={activeStoreTab === 'D-Mart' ? '#FFFFFF' : '#1D2421'} />
              <Text style={[styles.storePillText, activeStoreTab === 'D-Mart' && styles.storePillTextActive]}>
                D-Mart
              </Text>
            </TouchableOpacity>

            {/* Blinkit */}
            <TouchableOpacity
              style={[styles.storePill, activeStoreTab === 'Blinkit' && styles.storePillActive]}
              onPress={() => { setActiveStoreTab('Blinkit'); setSelectedStore('Blinkit'); }}
              activeOpacity={0.75}
            >
              <Zap size={14} color={activeStoreTab === 'Blinkit' ? '#FFFFFF' : '#EAB308'} />
              <Text style={[styles.storePillText, activeStoreTab === 'Blinkit' && styles.storePillTextActive]}>
                Blinkit
              </Text>
            </TouchableOpacity>

            {/* Zepto */}
            <TouchableOpacity
              style={[styles.storePill, activeStoreTab === 'Zepto' && styles.storePillActive]}
              onPress={() => { setActiveStoreTab('Zepto'); setSelectedStore('Zepto'); }}
              activeOpacity={0.75}
            >
              <Rocket size={14} color={activeStoreTab === 'Zepto' ? '#FFFFFF' : '#DC2626'} />
              <Text style={[styles.storePillText, activeStoreTab === 'Zepto' && styles.storePillTextActive]}>
                Zepto
              </Text>
            </TouchableOpacity>

            {/* More */}
            <TouchableOpacity
              style={[styles.storePill, activeStoreTab === 'More' && styles.storePillActive]}
              onPress={() => setActiveStoreTab('More')}
              activeOpacity={0.75}
            >
              <Grid size={14} color={activeStoreTab === 'More' ? '#FFFFFF' : '#1D2421'} />
              <Text style={[styles.storePillText, activeStoreTab === 'More' && styles.storePillTextActive]}>
                More
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        <ScrollView
          style={styles.mainScrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* 3. In-Store Mode Banner */}
          <LinearGradient
            colors={['#164E33', '#26543F', '#1B4734']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.inStoreBanner}
          >
            <Image 
              source={require('../../assets/images/basket.png')} 
              style={styles.bannerBgOverlay}
            />

            <View style={styles.bannerIconSquare}>
              <Zap size={20} color="#FFFFFF" fill="#FFFFFF" />
            </View>
            <View style={styles.bannerTextCol}>
              <Text style={styles.bannerTitle}>In-Store Mode: {activeStoreTab === 'All' ? 'D-Mart' : activeStoreTab}</Text>
              <Text style={styles.bannerSubtitle}>Focus mode with barcode scanner & live total</Text>
            </View>
            <TouchableOpacity
              style={styles.bannerStartBtn}
              onPress={() => router.push('/shopping-mode')}
              activeOpacity={0.85}
            >
              <Text style={styles.bannerStartBtnText}>Start →</Text>
            </TouchableOpacity>
          </LinearGradient>

          {/* 4. Add Item Input Row */}
          <View style={styles.addInputRow}>
            <View style={styles.addInputPill}>
              <Plus size={18} color="#66716C" />
              <TextInput
                style={styles.addTextInput}
                placeholder={`Add item to ${activeStoreTab === 'All' ? 'list' : activeStoreTab}...`}
                placeholderTextColor="#94A3B8"
                value={newItemText}
                onChangeText={setNewItemText}
                onSubmitEditing={handleQuickAdd}
                returnKeyType="done"
              />
            </View>
            <TouchableOpacity
              style={styles.addPlusBtn}
              onPress={handleQuickAdd}
              activeOpacity={0.8}
            >
              <Plus size={20} color="#FFFFFF" strokeWidth={2.5} />
            </TouchableOpacity>
          </View>

          {/* 5. DON'T BUY (Enough Stock at Home) SECTION */}
          <View style={styles.sectionBlock}>
            <View style={styles.sectionHeaderRow}>
              <ShieldAlert size={17} color="#C2410C" />
              <Text style={styles.dontBuyHeading}>DON'T BUY (Enough Stock at Home)</Text>
            </View>
            <Text style={styles.sectionSubtext}>
              GharLoop prevents adding these because your pantry already has sufficient stock.
            </Text>

            {/* DON'T BUY CARD 1: Maggi Ketchup */}
            <View style={[styles.itemCard, styles.dontBuyCard]}>
              <Image 
                source={require('../../assets/images/ketchup_jar.jpg')} 
                style={styles.ketchupThumb}
              />
              <View style={styles.itemContentCol}>
                <View style={styles.itemTitleRow}>
                  <Text style={styles.itemTitle}>Maggi Rich Tomato Ketchup</Text>
                  <TouchableOpacity style={styles.moreIconBtn}>
                    <MoreVertical size={16} color="#66716C" />
                  </TouchableOpacity>
                </View>
                <Text style={styles.itemMetaText}>1 bottle (1kg) • ₹145 est. • D-Mart</Text>

                {/* Warm Peach AI Check Box */}
                <View style={styles.aiCheckBox}>
                  <Text style={styles.aiCheckText}>
                    ⚠️ <Text style={{ fontWeight: '700' }}>AI Check:</Text> You already have 2 bottles at home (~1.4 bottles remaining). Typical usage lasts 28 more days.
                  </Text>
                </View>

                {/* Status Badge */}
                <View style={[styles.pillBadge, { backgroundColor: '#FFEDD5' }]}>
                  <View style={[styles.pillDot, { backgroundColor: '#C2410C' }]} />
                  <Text style={[styles.pillText, { color: '#C2410C' }]}>DON'T BUY</Text>
                </View>
              </View>
            </View>

            {/* DON'T BUY CARD 2: Basmati Rice */}
            <View style={[styles.itemCard, styles.dontBuyCard]}>
              <Image 
                source={require('../../assets/images/sugar_sack.jpg')} 
                style={styles.riceThumb}
              />
              <View style={styles.itemContentCol}>
                <View style={styles.itemTitleRow}>
                  <Text style={styles.itemTitle}>India Gate Basmati Rice 5kg</Text>
                  <TouchableOpacity style={styles.moreIconBtn}>
                    <MoreVertical size={16} color="#66716C" />
                  </TouchableOpacity>
                </View>
                <Text style={styles.itemMetaText}>1 bag (5kg) • ₹490 est. • D-Mart</Text>

                {/* Warm Peach AI Check Box */}
                <View style={styles.aiCheckBox}>
                  <Text style={styles.aiCheckText}>
                    ⚠️ <Text style={{ fontWeight: '700' }}>AI Check:</Text> Pantry container has 4.2 kg left. Will easily last till mid September.
                  </Text>
                </View>

                {/* Status Badge */}
                <View style={[styles.pillBadge, { backgroundColor: '#FFEDD5' }]}>
                  <View style={[styles.pillDot, { backgroundColor: '#C2410C' }]} />
                  <Text style={[styles.pillText, { color: '#C2410C' }]}>DON'T BUY</Text>
                </View>
              </View>
            </View>
          </View>

          {/* 6. MUST BUY IMMEDIATELY SECTION */}
          <View style={styles.sectionBlock}>
            <View style={styles.mustBuyHeaderRow}>
              <View style={styles.mustBuyLeftHeader}>
                <ShieldCheck size={18} color="#26543F" />
                <Text style={styles.mustBuyHeading}>Must Buy Immediately</Text>
              </View>
              <View style={styles.criticalBadge}>
                <Text style={styles.criticalBadgeText}>Critical</Text>
              </View>
            </View>

            {/* MUST BUY CARD 1: Amul Taaza Milk */}
            <View style={[styles.itemCard, styles.mustBuyCard]}>
              <Image 
                source={require('../../assets/images/amul_milk.jpg')} 
                style={styles.milkThumb}
              />
              <View style={styles.itemContentCol}>
                <Text style={styles.itemTitle}>Amul Taaza Toned Milk</Text>
                <Text style={styles.itemMetaText}>2 packets (500ml) • ₹68 est. • D-Mart</Text>
                <Text style={styles.lowStockWarning}>Only 1 packet left at home</Text>

                <View style={[styles.pillBadge, { backgroundColor: '#FEE2E2', marginTop: 6 }]}>
                  <View style={[styles.pillDot, { backgroundColor: '#DC2626' }]} />
                  <Text style={[styles.pillText, { color: '#DC2626' }]}>MUST BUY</Text>
                </View>
              </View>

              <TouchableOpacity 
                style={styles.cartBuyBtn}
                onPress={() => toggleShoppingItemBought('shop-1')}
                activeOpacity={0.7}
              >
                <ShoppingCart size={18} color="#26543F" />
              </TouchableOpacity>
            </View>
          </View>

          {/* 7. FLOATING SUMMARY BAR */}
          <View style={styles.summaryBar}>
            <View style={styles.summaryCol}>
              <Wallet size={20} color="#26543F" />
              <View style={{ marginLeft: 8 }}>
                <Text style={styles.summaryLabel}>Est. Total</Text>
                <Text style={styles.summaryValue}>₹2031</Text>
              </View>
            </View>

            <View style={styles.summaryCol}>
              <FileText size={20} color="#26543F" />
              <View style={{ marginLeft: 8 }}>
                <Text style={styles.summaryBoldText}>7 Items</Text>
                <Text style={styles.summarySubText}>3 Must Buy</Text>
              </View>
            </View>

            <TouchableOpacity 
              style={styles.viewFullListBtn}
              onPress={() => router.push('/shopping-mode')}
              activeOpacity={0.85}
            >
              <Text style={styles.viewFullListText}>View Full List →</Text>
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
  settingsBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#EAF3EE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  storePillsContainer: {
    height: 44,
    marginBottom: 8,
  },
  storePillsScroll: {
    paddingHorizontal: 16,
    gap: 8,
    alignItems: 'center',
  },
  storePill: {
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
  storePillActive: {
    backgroundColor: '#26543F',
    borderColor: '#26543F',
  },
  storePillText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#1D2421',
    includeFontPadding: false,
  },
  storePillTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  mainScrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  inStoreBanner: {
    marginHorizontal: 16,
    borderRadius: 20,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    position: 'relative',
    overflow: 'hidden',
    ...Shadows.sm,
  },
  bannerBgOverlay: {
    position: 'absolute',
    right: -10,
    top: -10,
    bottom: -10,
    width: 110,
    opacity: 0.22,
    resizeMode: 'contain',
  },
  bannerIconSquare: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerTextCol: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
  bannerTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  bannerSubtitle: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 2,
  },
  bannerStartBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    ...Shadows.sm,
  },
  bannerStartBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#164E33',
  },
  addInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 16,
  },
  addInputPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#ECEAE2',
    paddingHorizontal: 14,
    height: 46,
    gap: 8,
  },
  addTextInput: {
    flex: 1,
    fontSize: 13,
    color: '#1D2421',
  },
  addPlusBtn: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#26543F',
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.sm,
  },
  sectionBlock: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dontBuyHeading: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#C2410C',
  },
  sectionSubtext: {
    fontSize: 11.5,
    color: '#66716C',
    marginTop: 3,
    marginBottom: 12,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#ECEAE2',
    marginBottom: 12,
    ...Shadows.sm,
  },
  dontBuyCard: {
    borderLeftWidth: 3.5,
    borderLeftColor: '#EA580C',
  },
  mustBuyCard: {
    borderLeftWidth: 3.5,
    borderLeftColor: '#26543F',
    alignItems: 'center',
  },
  ketchupThumb: {
    width: 48,
    height: 64,
    resizeMode: 'contain',
    marginRight: 12,
  },
  riceThumb: {
    width: 48,
    height: 60,
    resizeMode: 'contain',
    marginRight: 12,
  },
  milkThumb: {
    width: 44,
    height: 58,
    resizeMode: 'contain',
    marginRight: 12,
  },
  itemContentCol: {
    flex: 1,
  },
  itemTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1D2421',
    flex: 1,
  },
  moreIconBtn: {
    padding: 2,
  },
  itemMetaText: {
    fontSize: 11.5,
    color: '#66716C',
    marginTop: 2,
  },
  aiCheckBox: {
    backgroundColor: '#FFF7ED',
    borderRadius: 10,
    padding: 9,
    marginTop: 8,
    marginBottom: 8,
  },
  aiCheckText: {
    fontSize: 11.5,
    color: '#9A3412',
    lineHeight: 16,
  },
  pillBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
    paddingVertical: 2.5,
    borderRadius: 10,
    gap: 4,
    alignSelf: 'flex-start',
  },
  pillDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  pillText: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  mustBuyHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  mustBuyLeftHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  mustBuyHeading: {
    fontSize: 14,
    fontWeight: '700',
    color: '#26543F',
  },
  criticalBadge: {
    backgroundColor: '#EAF3EE',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  criticalBadgeText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#26543F',
  },
  lowStockWarning: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#DC2626',
    marginTop: 2,
  },
  cartBuyBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#EAF3EE',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  summaryBar: {
    marginHorizontal: 16,
    backgroundColor: '#EBF4EF',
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
  summaryLabel: {
    fontSize: 10,
    color: '#66716C',
    fontWeight: '600',
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1D2421',
  },
  summaryBoldText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1D2421',
  },
  summarySubText: {
    fontSize: 10,
    color: '#66716C',
  },
  viewFullListBtn: {
    backgroundColor: '#26543F',
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  viewFullListText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
