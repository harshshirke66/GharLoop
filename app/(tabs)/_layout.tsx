import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { Tabs, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { 
  Home, 
  Package, 
  Scan, 
  ShoppingCart, 
  Users 
} from 'lucide-react-native';
import { Colors, Typography, Spacing, Shadows } from '../../src/theme';
import { useHousehold } from '../../src/context/HouseholdContext';

export default function TabsLayout() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { shoppingList, familyRequests } = useHousehold();

  const pendingShoppingCount = shoppingList.filter((s) => !s.isBought && s.priority !== 'DONT_BUY').length || 8;
  const pendingRequestsCount = familyRequests.filter((r) => r.status === 'Pending').length || 4;

  const bottomInset = Math.max(insets.bottom, 12);
  const tabHeight = 62 + bottomInset;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: [
          styles.tabBar,
          {
            height: tabHeight,
            paddingBottom: bottomInset,
          },
        ],
        tabBarShowLabel: true,
        tabBarActiveTintColor: '#26543F',
        tabBarInactiveTintColor: '#66716C',
        tabBarLabelStyle: styles.tabBarLabel,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <Home 
              size={23} 
              color={color} 
              fill={focused ? '#26543F' : 'none'} 
              strokeWidth={focused ? 2.2 : 2} 
            />
          ),
        }}
      />

      <Tabs.Screen
        name="inventory"
        options={{
          title: 'Inventory',
          tabBarIcon: ({ color, focused }) => (
            <Package 
              size={23} 
              color={color} 
              strokeWidth={focused ? 2.5 : 2} 
            />
          ),
        }}
      />

      {/* Central Elevated Floating Scan Button */}
      <Tabs.Screen
        name="scan-hub"
        options={{
          title: 'Scan',
          tabBarIcon: () => null,
          tabBarButton: () => (
            <View style={styles.centerScanWrapper}>
              <TouchableOpacity
                style={styles.centerScanButton}
                onPress={() => router.push('/scan')}
                activeOpacity={0.85}
                accessibilityLabel="Open Household Scanner"
              >
                <Scan size={24} color="#FFFFFF" strokeWidth={2.5} />
              </TouchableOpacity>
              <Text style={styles.scanLabel}>Scan</Text>
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="shopping"
        options={{
          title: 'Shopping',
          tabBarBadge: pendingShoppingCount > 0 ? pendingShoppingCount : undefined,
          tabBarBadgeStyle: styles.badgeStyle,
          tabBarIcon: ({ color, focused }) => (
            <ShoppingCart 
              size={23} 
              color={color} 
              strokeWidth={focused ? 2.5 : 2} 
            />
          ),
        }}
      />

      <Tabs.Screen
        name="family"
        options={{
          title: 'Family',
          tabBarBadge: pendingRequestsCount > 0 ? pendingRequestsCount : undefined,
          tabBarBadgeStyle: styles.badgeStyle,
          tabBarIcon: ({ color, focused }) => (
            <Users 
              size={23} 
              color={color} 
              strokeWidth={focused ? 2.5 : 2} 
            />
          ),
        }}
      />

      {/* Hidden helper route */}
      <Tabs.Screen
        name="profile"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    borderTopWidth: 0,
    paddingTop: 10,
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    elevation: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.09,
    shadowRadius: 18,
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  centerScanWrapper: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    top: -22,
    height: 70,
  },
  centerScanButton: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#26543F',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#FFFFFF',
    elevation: 8,
    shadowColor: '#26543F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
  },
  scanLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#66716C',
    marginTop: 2,
  },
  badgeStyle: {
    backgroundColor: '#D97745',
    color: '#FFFFFF',
    fontSize: 9.5,
    fontWeight: '700',
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    lineHeight: 15,
  },
});
