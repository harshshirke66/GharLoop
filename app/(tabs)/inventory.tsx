import React, { useState, useMemo } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  ScrollView, 
  FlatList, 
  TouchableOpacity,
  Image 
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  Search, 
  SlidersHorizontal, 
  Settings, 
  Camera, 
  Focus,
  Scan,
  ScanLine,
  Clock,
  AlertTriangle,
  Sprout,
  CheckSquare,
  Shield,
  MoreVertical,
  ChevronRight,
  X
} from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../../src/theme';
import { useHousehold } from '../../src/context/HouseholdContext';
import { EmptyState } from '../../src/components/EmptyState';
import { ItemCategory, InventoryItem } from '../../src/types';

type FilterTab = 'All' | 'Expiring' | 'Low Stock' | 'Fresh' | 'Finished';

const FILTER_TABS: { label: FilterTab; icon?: any; iconColor?: string }[] = [
  { label: 'All' },
  { label: 'Expiring', icon: Clock, iconColor: '#DC2626' },
  { label: 'Low Stock', icon: AlertTriangle, iconColor: '#EA580C' },
  { label: 'Fresh', icon: Sprout, iconColor: '#16A34A' },
  { label: 'Finished', icon: CheckSquare, iconColor: '#4B5563' },
];

const CATEGORIES: ('All' | ItemCategory)[] = [
  'All',
  'Dairy',
  'Staples',
  'Snacks',
  'Beverages',
  'Cleaning',
  'Personal Care',
];

// Helper to get image asset if available
function getItemImage(itemId: string) {
  switch (itemId) {
    case 'item-1':
      return require('../../assets/images/amul_cheese.jpg');
    case 'item-2':
      return require('../../assets/images/amul_milk.jpg');
    case 'item-3':
      return require('../../assets/images/yogurt_cup.jpg');
    case 'item-4':
      return require('../../assets/images/tea_bowl.jpg');
    case 'item-7':
      return require('../../assets/images/sugar_sack.jpg');
    case 'item-8':
      return require('../../assets/images/detergent_bottle.jpg');
    case 'item-6':
      return require('../../assets/images/ketchup_jar.jpg');
    default:
      return null;
  }
}

export default function InventoryScreen() {
  const router = useRouter();
  const { inventory, markInventoryItemFinished } = useHousehold();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ItemCategory>('All');

  // Filter items
  const filteredInventory = useMemo(() => {
    return inventory.filter((item) => {
      // 1. Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesBrand = item.brand.toLowerCase().includes(q);
        const matchesCategory = item.category.toLowerCase().includes(q);
        if (!matchesName && !matchesBrand && !matchesCategory) return false;
      }

      // 2. Category Filter
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }

      // 3. Status Tab Filter
      if (activeFilter === 'Expiring') {
        return !item.isFinished && (item.status === 'USE_SOON' || item.predictedRunOutDays <= 2);
      }
      if (activeFilter === 'Low Stock') {
        return !item.isFinished && (item.status === 'RUNNING_LOW' || item.remainingPercent < 30);
      }
      if (activeFilter === 'Fresh') {
        return !item.isFinished && (item.status === 'FRESH' || item.status === 'ENOUGH');
      }
      if (activeFilter === 'Finished') {
        return item.isFinished || item.quantity === 0;
      }

      return true;
    });
  }, [inventory, searchQuery, activeFilter, selectedCategory]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        {/* 1. Top Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Inventory</Text>
            <Text style={styles.subtitle}>
              {inventory.filter((i) => !i.isFinished).length} active items remembered at home
            </Text>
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

        {/* 2. Search Bar + Filter Icon */}
        <View style={styles.searchRow}>
          <View style={styles.searchBar}>
            <Search size={18} color="#94A3B8" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search your home (e.g. Milk, Rice, Atta)"
              placeholderTextColor="#94A3B8"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearSearch}>
                <X size={16} color="#64748B" />
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity 
            style={styles.filterBtn}
            activeOpacity={0.7}
          >
            <SlidersHorizontal size={18} color="#26543F" />
          </TouchableOpacity>
        </View>

        {/* 3. Kitchen Visual Scan Banner */}
        <LinearGradient
          colors={['#164E33', '#26543F', '#1B4734']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.kitchenScanBanner}
        >
          {/* Subtle Kitchen ambient background overlay on right */}
          <Image 
            source={require('../../assets/images/bill_scan_banner.jpg')} 
            style={styles.bannerBgOverlay}
          />

          <View style={styles.bannerIconSquare}>
            <Focus size={24} color="#FFFFFF" strokeWidth={2.3} />
          </View>
          <View style={styles.bannerTextCol}>
            <Text style={styles.bannerTitle}>Kitchen Visual Scan</Text>
            <Text style={styles.bannerSubtitle}>Take a photo to auto-detect what was used</Text>
          </View>
          <TouchableOpacity
            style={styles.bannerScanBtn}
            onPress={() => router.push('/scan/kitchen')}
            activeOpacity={0.85}
          >
            <Camera size={16} color="#164E33" strokeWidth={2.4} />
            <Text style={styles.bannerScanBtnText}>Scan now</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* 4. Status Filter Pills (Horizontal Scroll) */}
        <View style={styles.statusPillsContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            contentContainerStyle={styles.filterPillsScroll}
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.label;
              const IconComponent = tab.icon;
              return (
                <TouchableOpacity
                  key={tab.label}
                  onPress={() => setActiveFilter(tab.label)}
                  style={[
                    styles.filterPill,
                    isSelected && styles.filterPillActive,
                  ]}
                  activeOpacity={0.75}
                >
                  {IconComponent && (
                    <IconComponent 
                      size={13} 
                      color={isSelected ? '#FFFFFF' : (tab.iconColor || '#1D2421')} 
                    />
                  )}
                  <Text 
                    style={[styles.filterPillText, isSelected && styles.filterPillTextActive]}
                    numberOfLines={1}
                  >
                    {tab.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* 5. Category Underline Tabs */}
        <View style={styles.categoryTabsContainer}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            contentContainerStyle={styles.categoryTabsScroll}
          >
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setSelectedCategory(cat)}
                  style={styles.catTabItem}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.catTabText, isSelected && styles.catTabTextActive]}>
                    {cat}
                  </Text>
                  {isSelected && <View style={styles.catActiveUnderline} />}
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* 6. Inventory Items List */}
        <FlatList
          data={filteredInventory}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const imgSource = getItemImage(item.id);
            const isUrgent = item.status === 'USE_SOON';
            const isLow = item.status === 'RUNNING_LOW';
            const isFresh = item.status === 'FRESH' || item.status === 'ENOUGH';
            const isFinished = item.isFinished || item.quantity === 0;

            let badgeBg = '#DCFCE7';
            let badgeText = '#16A34A';
            let badgeDot = '#16A34A';
            let badgeLabel = 'IN STOCK';

            if (isUrgent) {
              badgeBg = '#FEE2E2';
              badgeText = '#DC2626';
              badgeDot = '#DC2626';
              badgeLabel = 'USE SOON';
            } else if (isLow) {
              badgeBg = '#FFEDD5';
              badgeText = '#EA580C';
              badgeDot = '#EA580C';
              badgeLabel = 'LOW STOCK';
            } else if (isFinished) {
              badgeBg = '#F3F4F6';
              badgeText = '#6B7280';
              badgeDot = '#9CA3AF';
              badgeLabel = 'EXPIRED';
            }

            return (
              <TouchableOpacity
                style={[
                  styles.itemCard,
                  isFinished && styles.itemCardFinished,
                ]}
                onPress={() => router.push(`/product/${item.id}`)}
                activeOpacity={0.8}
              >
                {/* Left Thumbnail */}
                <View style={styles.thumbnailBox}>
                  {imgSource ? (
                    <Image source={imgSource} style={styles.itemImage} />
                  ) : (
                    <Text style={{ fontSize: 26 }}>{item.emoji || '📦'}</Text>
                  )}
                </View>

                {/* Center Content */}
                <View style={styles.itemCenterCol}>
                  <Text 
                    style={[
                      styles.itemName,
                      isFinished && styles.itemNameFinished,
                    ]} 
                    numberOfLines={1}
                  >
                    {item.name}
                  </Text>
                  <Text style={styles.itemSub} numberOfLines={1}>
                    {item.displayQuantity} • {item.brand}
                  </Text>

                  <View style={styles.itemBadgeRow}>
                    <View style={[styles.statusBadgePill, { backgroundColor: badgeBg }]}>
                      <View style={[styles.statusBadgeDot, { backgroundColor: badgeDot }]} />
                      <Text style={[styles.statusBadgeText, { color: badgeText }]}>
                        {badgeLabel}
                      </Text>
                    </View>

                    <View style={styles.expiryInfoRow}>
                      {item.category === 'Cleaning' ? (
                        <Shield size={12} color="#66716C" />
                      ) : (
                        <Clock size={12} color={isUrgent ? '#DC2626' : '#66716C'} />
                      )}
                      <Text 
                        style={[
                          styles.expiryInfoText,
                          isUrgent && { color: '#DC2626', fontWeight: '700' }
                        ]}
                      >
                        {item.category === 'Cleaning' ? 'Non-perishable' : item.expiryFormatted}
                      </Text>
                    </View>
                  </View>
                </View>

                {/* Right Action */}
                <View style={styles.itemRightCol}>
                  {!isFinished ? (
                    <>
                      <TouchableOpacity 
                        style={styles.moreBtn}
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                      >
                        <MoreVertical size={16} color="#66716C" />
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.finishedPillBtn}
                        onPress={(e) => {
                          e.stopPropagation();
                          markInventoryItemFinished(item.id);
                        }}
                        activeOpacity={0.7}
                      >
                        <Text style={styles.finishedPillBtnText}>Finished</Text>
                      </TouchableOpacity>
                    </>
                  ) : (
                    <ChevronRight size={18} color="#94A3B8" />
                  )}
                </View>
              </TouchableOpacity>
            );
          }}
          ListEmptyComponent={() => (
            <EmptyState
              emoji="🔍"
              title="No items found"
              description={
                searchQuery
                  ? `No groceries matched "${searchQuery}". Try a different term or scan a bill.`
                  : `No items in the "${activeFilter}" filter.`
              }
              actionTitle="Scan a Bill or Product"
              onAction={() => router.push('/scan')}
            />
          )}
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
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#ECEAE2',
    paddingHorizontal: 14,
    height: 44,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#1D2421',
  },
  clearSearch: {
    padding: 4,
  },
  filterBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#ECEAE2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  kitchenScanBanner: {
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
    right: 0,
    top: 0,
    bottom: 0,
    width: 140,
    opacity: 0.18,
    resizeMode: 'cover',
  },
  bannerIconSquare: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerTextCol: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
  bannerTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  bannerSubtitle: {
    fontSize: 11.5,
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 2,
  },
  bannerScanBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 22,
    gap: 6,
    ...Shadows.sm,
  },
  bannerScanBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#164E33',
  },
  statusPillsContainer: {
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
  categoryTabsContainer: {
    height: 40,
    borderBottomWidth: 1,
    borderBottomColor: '#ECEAE2',
    marginBottom: 6,
  },
  categoryTabsScroll: {
    paddingHorizontal: 16,
    gap: 20,
    alignItems: 'center',
  },
  catTabItem: {
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    flexShrink: 0,
    paddingHorizontal: 2,
  },
  catTabText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#66716C',
    includeFontPadding: false,
  },
  catTabTextActive: {
    color: '#26543F',
    fontWeight: '700',
  },
  catActiveUnderline: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: '#26543F',
    borderRadius: 1.5,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 100,
    gap: 10,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#ECEAE2',
    ...Shadows.sm,
  },
  itemCardFinished: {
    backgroundColor: '#F8F9F9',
    opacity: 0.85,
  },
  thumbnailBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F8FAF9',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  itemImage: {
    width: 44,
    height: 44,
    resizeMode: 'contain',
  },
  itemCenterCol: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1D2421',
  },
  itemNameFinished: {
    textDecorationLine: 'line-through',
    color: '#66716C',
  },
  itemSub: {
    fontSize: 11.5,
    color: '#66716C',
    marginTop: 2,
  },
  itemBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
  },
  statusBadgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    gap: 4,
  },
  statusBadgeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  statusBadgeText: {
    fontSize: 8.5,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  expiryInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  expiryInfoText: {
    fontSize: 11,
    color: '#66716C',
  },
  itemRightCol: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 48,
  },
  moreBtn: {
    padding: 2,
  },
  finishedPillBtn: {
    backgroundColor: '#EAF3EE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
  },
  finishedPillBtnText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#26543F',
  },
});
