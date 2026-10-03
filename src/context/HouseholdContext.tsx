import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  InventoryItem, 
  ShoppingItem, 
  FamilyMember, 
  FamilyRequest, 
  TimelineEvent, 
  AISmartInsight, 
  NotificationItem, 
  MonthlyEssential,
  StoreType,
  KitchenDiffItem 
} from '../types';
import {
  INITIAL_INVENTORY,
  INITIAL_SHOPPING_LIST,
  INITIAL_FAMILY_MEMBERS,
  INITIAL_FAMILY_REQUESTS,
  INITIAL_TIMELINE_EVENTS,
  INITIAL_SMART_INSIGHTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_MONTHLY_ESSENTIALS,
  MOCK_KITCHEN_DIFF,
  MOCK_BILL_PARSED_ITEMS
} from '../data/mockData';

interface HouseholdContextType {
  // State
  inventory: InventoryItem[];
  shoppingList: ShoppingItem[];
  familyMembers: FamilyMember[];
  familyRequests: FamilyRequest[];
  timelineEvents: TimelineEvent[];
  smartInsights: AISmartInsight[];
  notifications: NotificationItem[];
  monthlyEssentials: MonthlyEssential[];
  kitchenDiff: KitchenDiffItem[];
  selectedStore: StoreType | 'All';
  onboardingCompleted: boolean;
  activeToast: string | null;

  // Actions
  setSelectedStore: (store: StoreType | 'All') => void;
  setOnboardingCompleted: (val: boolean) => void;
  showToast: (message: string) => void;
  hideToast: () => void;

  // Inventory actions
  markInventoryItemFinished: (id: string) => void;
  updateInventoryQuantity: (id: string, quantity: number, displayQuantity?: string) => void;
  updateInventoryExpiry: (id: string, expiryDate: string, expiryFormatted: string) => void;
  addInventoryItem: (item: Partial<InventoryItem>) => void;
  deleteInventoryItem: (id: string) => void;
  addBillItemsToInventory: (items?: typeof MOCK_BILL_PARSED_ITEMS) => number;

  // Shopping actions
  toggleShoppingItemBought: (id: string) => void;
  addShoppingItem: (item: Partial<ShoppingItem>) => void;
  removeShoppingItem: (id: string) => void;
  clearBoughtShoppingItems: () => void;

  // Family actions
  addFamilyRequest: (req: {
    item: string;
    requestedBy: string;
    store?: StoreType;
    assignedTo?: string;
    rawVoiceInput?: string;
    notes?: string;
  }) => void;
  updateRequestStatus: (id: string, status: 'Pending' | 'Bought' | 'Cancelled') => void;

  // Kitchen scan actions
  confirmKitchenDiff: (diffId: string) => void;
  dismissKitchenDiff: (diffId: string) => void;

  // Monthly Essentials
  togglePauseMonthlyEssential: (id: string) => void;

  // Notifications
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Reset
  resetToMockData: () => void;
}

const HouseholdContext = createContext<HouseholdContextType | undefined>(undefined);

export const HouseholdProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>(INITIAL_SHOPPING_LIST);
  const [familyMembers] = useState<FamilyMember[]>(INITIAL_FAMILY_MEMBERS);
  const [familyRequests, setFamilyRequests] = useState<FamilyRequest[]>(INITIAL_FAMILY_REQUESTS);
  const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>(INITIAL_TIMELINE_EVENTS);
  const [smartInsights, setSmartInsights] = useState<AISmartInsight[]>(INITIAL_SMART_INSIGHTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [monthlyEssentials, setMonthlyEssentials] = useState<MonthlyEssential[]>(INITIAL_MONTHLY_ESSENTIALS);
  const [kitchenDiff, setKitchenDiff] = useState<KitchenDiffItem[]>(MOCK_KITCHEN_DIFF);
  const [selectedStore, setSelectedStore] = useState<StoreType | 'All'>('D-Mart');
  const [onboardingCompleted, setOnboardingCompleted] = useState<boolean>(false);
  const [activeToast, setActiveToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setActiveToast(message);
    setTimeout(() => {
      setActiveToast((prev) => (prev === message ? null : prev));
    }, 3200);
  };

  const hideToast = () => setActiveToast(null);

  // Mark an item as finished
  const markInventoryItemFinished = (id: string) => {
    const item = inventory.find((i) => i.id === id);
    if (!item) return;

    // 1. Update inventory item
    setInventory((prev) =>
      prev.map((i) =>
        i.id === id
          ? {
              ...i,
              quantity: 0,
              displayQuantity: '0 (Finished)',
              remainingPercent: 0,
              predictedRunOutDays: 0,
              status: 'EXPIRED' as const,
              isFinished: true,
              expiryFormatted: 'Finished today',
            }
          : i
      )
    );

    // 2. Add to shopping list if not already there
    setShoppingList((prev) => {
      const exists = prev.some((s) => s.name.toLowerCase() === item.name.toLowerCase() && !s.isBought);
      if (exists) return prev;
      return [
        {
          id: `shop-auto-${Date.now()}`,
          name: item.name,
          brand: item.brand,
          category: item.category,
          quantity: 1,
          unit: item.unit,
          displayQuantity: `1 ${item.unit}`,
          store: 'D-Mart',
          priceEst: 75,
          priority: 'MUST_BUY',
          isBought: false,
          stockRemainingText: '0 remaining (Finished today)',
        },
        ...prev,
      ];
    });

    // 3. Add to timeline
    const newEvent: TimelineEvent = {
      id: `event-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      dateHeader: 'Today',
      relativeTime: 'Just now',
      emoji: item.emoji || '📦',
      title: `${item.name} marked finished`,
      description: `Consumed completely. Automatically queued to your shopping list.`,
      type: 'finished',
    };
    setTimelineEvents((prev) => [newEvent, ...prev]);

    // 4. Add notification
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      title: `${item.name} finished`,
      description: `Added to your shopping list so you never run out.`,
      time: 'Just now',
      type: 'warning',
      isRead: false,
      actionUrl: '/shopping',
    };
    setNotifications((prev) => [newNotif, ...prev]);

    showToast(`Marked ${item.name} as finished & added to shopping list.`);
  };

  const updateInventoryQuantity = (id: string, quantity: number, displayQuantity?: string) => {
    setInventory((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const remPercent = Math.min(100, Math.max(0, Math.round((quantity / 2) * 100)));
        return {
          ...item,
          quantity,
          displayQuantity: displayQuantity || `${quantity} ${item.unit}`,
          remainingPercent: remPercent,
          status: quantity <= 0 ? 'EXPIRED' : remPercent < 30 ? 'RUNNING_LOW' : 'ENOUGH',
          isFinished: quantity <= 0,
        };
      })
    );
    showToast('Quantity updated.');
  };

  const updateInventoryExpiry = (id: string, expiryDate: string, expiryFormatted: string) => {
    setInventory((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              expiryDate,
              expiryFormatted,
              needsExpiryScan: false,
            }
          : item
      )
    );
    showToast('Expiry date updated.');
  };

  const addInventoryItem = (item: Partial<InventoryItem>) => {
    const newItem: InventoryItem = {
      id: item.id || `inv-${Date.now()}`,
      name: item.name || 'New Item',
      brand: item.brand || 'Household',
      category: item.category || 'Staples',
      quantity: item.quantity ?? 1,
      unit: item.unit || 'unit',
      displayQuantity: item.displayQuantity || `${item.quantity || 1} ${item.unit || 'unit'}`,
      expiryDate: item.expiryDate || '2026-12-31',
      expiryFormatted: item.expiryFormatted || 'Fresh',
      purchaseDate: new Date().toISOString().split('T')[0],
      purchaseDateFormatted: 'Purchased today',
      status: item.status || 'FRESH',
      typicalDurationDays: item.typicalDurationDays || 15,
      remainingPercent: item.remainingPercent ?? 100,
      predictedRunOutDays: item.predictedRunOutDays ?? 14,
      emoji: item.emoji || '📦',
      notes: item.notes,
    };
    setInventory((prev) => [newItem, ...prev]);

    // Timeline event
    setTimelineEvents((prev) => [
      {
        id: `event-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        dateHeader: 'Today',
        relativeTime: 'Just now',
        emoji: newItem.emoji,
        title: `${newItem.name} added`,
        description: `Added to household inventory.`,
        type: 'bought',
      },
      ...prev,
    ]);

    showToast(`Added ${newItem.name} to inventory.`);
  };

  const deleteInventoryItem = (id: string) => {
    setInventory((prev) => prev.filter((i) => i.id !== id));
    showToast('Item removed from inventory.');
  };

  const addBillItemsToInventory = (items: typeof MOCK_BILL_PARSED_ITEMS = MOCK_BILL_PARSED_ITEMS) => {
    const newItems: InventoryItem[] = items.map((bi) => ({
      id: `inv-bill-${bi.id}-${Date.now()}`,
      name: bi.name,
      brand: bi.brand,
      category: bi.category,
      quantity: bi.quantity,
      unit: 'pack',
      displayQuantity: `${bi.quantity} pack`,
      expiryDate: '2026-09-15',
      expiryFormatted: 'Fresh (needs expiry scan)',
      purchaseDate: new Date().toISOString().split('T')[0],
      purchaseDateFormatted: 'Purchased today (Bill Scan)',
      status: 'FRESH',
      typicalDurationDays: 20,
      remainingPercent: 100,
      predictedRunOutDays: 18,
      emoji: bi.emoji,
      needsExpiryScan: true,
    }));

    setInventory((prev) => [...newItems, ...prev]);

    // Add timeline event
    setTimelineEvents((prev) => [
      {
        id: `event-bill-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        dateHeader: 'Today',
        relativeTime: 'Just now',
        emoji: '🧾',
        title: '14 groceries added from bill scan',
        description: `D-Mart receipt parsed and organized into household memory.`,
        type: 'bought',
      },
      ...prev,
    ]);

    // Notification
    setNotifications((prev) => [
      {
        id: `notif-bill-${Date.now()}`,
        title: 'Bill scan processed',
        description: `${newItems.length} items added to household inventory.`,
        time: 'Just now',
        type: 'shopping',
        isRead: false,
        actionUrl: '/inventory',
      },
      ...prev,
    ]);

    showToast(`${newItems.length} groceries added from bill scan.`);
    return newItems.length;
  };

  const toggleShoppingItemBought = (id: string) => {
    setShoppingList((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextBought = !item.isBought;
        
        // If marked bought, let's update corresponding inventory item if any
        if (nextBought) {
          setInventory((inv) =>
            inv.map((invItem) => {
              if (invItem.name.toLowerCase().includes(item.name.toLowerCase().slice(0, 5))) {
                return {
                  ...invItem,
                  quantity: invItem.quantity + item.quantity,
                  displayQuantity: `${invItem.quantity + item.quantity} ${invItem.unit}`,
                  remainingPercent: 100,
                  status: 'FRESH',
                  isFinished: false,
                  expiryFormatted: 'Fresh stock',
                };
              }
              return invItem;
            })
          );

          // Add timeline event
          setTimelineEvents((events) => [
            {
              id: `event-bought-${Date.now()}`,
              date: new Date().toISOString().split('T')[0],
              dateHeader: 'Today',
              relativeTime: 'Just now',
              emoji: '🛍️',
              title: `Purchased ${item.name}`,
              description: `Bought from ${item.store}. Inventory replenished.`,
              type: 'shopping_trip',
            },
            ...events,
          ]);
        }

        return { ...item, isBought: nextBought };
      })
    );
  };

  const addShoppingItem = (item: Partial<ShoppingItem>) => {
    const newItem: ShoppingItem = {
      id: item.id || `shop-${Date.now()}`,
      name: item.name || 'New Item',
      brand: item.brand,
      category: item.category || 'Staples',
      quantity: item.quantity || 1,
      unit: item.unit || 'unit',
      displayQuantity: item.displayQuantity || `${item.quantity || 1} ${item.unit || 'unit'}`,
      store: item.store || 'D-Mart',
      priceEst: item.priceEst || 80,
      priority: item.priority || 'MUST_BUY',
      reason: item.reason,
      requestedBy: item.requestedBy,
      isBought: false,
    };
    setShoppingList((prev) => [newItem, ...prev]);
    showToast(`Added ${newItem.name} to shopping list.`);
  };

  const removeShoppingItem = (id: string) => {
    setShoppingList((prev) => prev.filter((i) => i.id !== id));
    showToast('Removed item from shopping list.');
  };

  const clearBoughtShoppingItems = () => {
    setShoppingList((prev) => prev.filter((i) => !i.isBought));
    showToast('Cleared purchased items.');
  };

  const addFamilyRequest = (req: {
    item: string;
    requestedBy: string;
    store?: StoreType;
    assignedTo?: string;
    rawVoiceInput?: string;
    notes?: string;
  }) => {
    const store = req.store || 'D-Mart';
    const assigned = req.assignedTo || 'Harsh';
    const newReq: FamilyRequest = {
      id: `req-${Date.now()}`,
      item: req.item,
      requestedBy: req.requestedBy,
      assignedTo: assigned,
      store: store,
      status: 'Pending',
      date: 'Just now',
      rawVoiceInput: req.rawVoiceInput,
      notes: req.notes,
    };

    setFamilyRequests((prev) => [newReq, ...prev]);

    // Also add to shopping list
    const newShoppingItem: ShoppingItem = {
      id: `shop-req-${Date.now()}`,
      name: req.item,
      category: 'Snacks',
      quantity: 1,
      unit: 'pack',
      displayQuantity: '1 pack',
      store: store,
      priceEst: 120,
      priority: 'MOM_REQUESTED',
      requestedBy: req.requestedBy,
      isBought: false,
      stockRemainingText: `Requested by ${req.requestedBy}`,
    };
    setShoppingList((prev) => [newShoppingItem, ...prev]);

    // Timeline event
    setTimelineEvents((prev) => [
      {
        id: `event-req-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        dateHeader: 'Today',
        relativeTime: 'Just now',
        emoji: '👨‍👩‍👧',
        title: `${req.requestedBy} added request`,
        description: `"${req.item}" assigned to ${assigned} for ${store}.`,
        type: 'request_added',
      },
      ...prev,
    ]);

    // Notification
    setNotifications((prev) => [
      {
        id: `notif-req-${Date.now()}`,
        title: `${req.requestedBy} added a request`,
        description: `Bring "${req.item}" from ${store}.`,
        time: 'Just now',
        type: 'family',
        isRead: false,
        actionUrl: '/family',
      },
      ...prev,
    ]);

    showToast(`${req.requestedBy}'s request added to ${store} list.`);
  };

  const updateRequestStatus = (id: string, status: 'Pending' | 'Bought' | 'Cancelled') => {
    setFamilyRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status } : req))
    );
    showToast(`Request marked as ${status.toLowerCase()}.`);
  };

  const confirmKitchenDiff = (diffId: string) => {
    const diff = kitchenDiff.find((d) => d.id === diffId);
    if (!diff) return;

    setKitchenDiff((prev) =>
      prev.map((d) => (d.id === diffId ? { ...d, status: 'confirmed' as const } : d))
    );

    if (diff.changeType === 'finished') {
      const invItem = inventory.find((i) => i.name.toLowerCase().includes(diff.name.toLowerCase().slice(0, 5)));
      if (invItem) {
        markInventoryItemFinished(invItem.id);
      }
    } else if (diff.changeType === 'reduced') {
      const invItem = inventory.find((i) => i.name.toLowerCase().includes(diff.name.toLowerCase().slice(0, 5)));
      if (invItem) {
        updateInventoryQuantity(invItem.id, 1, '1 packet');
      }
    }

    showToast(`Confirmed change for ${diff.name}.`);
  };

  const dismissKitchenDiff = (diffId: string) => {
    setKitchenDiff((prev) =>
      prev.map((d) => (d.id === diffId ? { ...d, status: 'dismissed' as const } : d))
    );
    showToast('Dismissed change.');
  };

  const togglePauseMonthlyEssential = (id: string) => {
    setMonthlyEssentials((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isPaused: !item.isPaused } : item
      )
    );
    showToast('Updated monthly essential schedule.');
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    showToast('All notifications marked read.');
  };

  const resetToMockData = () => {
    setInventory(INITIAL_INVENTORY);
    setShoppingList(INITIAL_SHOPPING_LIST);
    setFamilyRequests(INITIAL_FAMILY_REQUESTS);
    setTimelineEvents(INITIAL_TIMELINE_EVENTS);
    setSmartInsights(INITIAL_SMART_INSIGHTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setMonthlyEssentials(INITIAL_MONTHLY_ESSENTIALS);
    setKitchenDiff(MOCK_KITCHEN_DIFF);
    setSelectedStore('D-Mart');
    showToast('Prototype data reset to defaults.');
  };

  return (
    <HouseholdContext.Provider
      value={{
        inventory,
        shoppingList,
        familyMembers,
        familyRequests,
        timelineEvents,
        smartInsights,
        notifications,
        monthlyEssentials,
        kitchenDiff,
        selectedStore,
        onboardingCompleted,
        activeToast,
        setSelectedStore,
        setOnboardingCompleted,
        showToast,
        hideToast,
        markInventoryItemFinished,
        updateInventoryQuantity,
        updateInventoryExpiry,
        addInventoryItem,
        deleteInventoryItem,
        addBillItemsToInventory,
        toggleShoppingItemBought,
        addShoppingItem,
        removeShoppingItem,
        clearBoughtShoppingItems,
        addFamilyRequest,
        updateRequestStatus,
        confirmKitchenDiff,
        dismissKitchenDiff,
        togglePauseMonthlyEssential,
        markNotificationRead,
        markAllNotificationsRead,
        resetToMockData,
      }}
    >
      {children}
    </HouseholdContext.Provider>
  );
};

export const useHousehold = () => {
  const context = useContext(HouseholdContext);
  if (!context) {
    throw new Error('useHousehold must be used within a HouseholdProvider');
  }
  return context;
};
