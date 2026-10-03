export type ItemCategory = 
  | 'Dairy'
  | 'Staples'
  | 'Snacks'
  | 'Beverages'
  | 'Cleaning'
  | 'Personal Care'
  | 'Produce';

export type StockStatus = 'USE_SOON' | 'RUNNING_LOW' | 'ENOUGH' | 'EXPIRED' | 'FRESH';

export interface InventoryItem {
  id: string;
  name: string;
  brand: string;
  category: ItemCategory;
  quantity: number;
  unit: string;
  displayQuantity: string; // e.g. "1 packet", "5 kg", "2 bottles"
  expiryDate: string; // ISO date string e.g. "2026-08-21"
  expiryFormatted: string; // e.g. "Expires tomorrow", "Expires in 3 days"
  purchaseDate: string;
  purchaseDateFormatted: string; // e.g. "Purchased 5 days ago"
  status: StockStatus;
  typicalDurationDays: number; // e.g. 10
  remainingPercent: number; // 0 - 100
  predictedRunOutDays: number;
  emoji: string;
  isFinished?: boolean;
  notes?: string;
  needsExpiryScan?: boolean;
}

export type StoreType = 'D-Mart' | 'Blinkit' | 'Zepto' | 'Local Store';

export type ShoppingPriority = 
  | 'MUST_BUY' 
  | 'RUNNING_LOW' 
  | 'MOM_REQUESTED' 
  | 'MONTHLY_ESSENTIALS' 
  | 'DONT_BUY';

export interface ShoppingItem {
  id: string;
  name: string;
  brand?: string;
  category: ItemCategory;
  quantity: number;
  unit: string;
  displayQuantity: string;
  store: StoreType;
  priceEst: number; // in INR
  priority: ShoppingPriority;
  reason?: string; // especially for DONT_BUY e.g. "You already have 2 bottles at home."
  requestedBy?: string; // e.g. "Mom"
  isBought: boolean;
  inCart?: boolean;
  stockRemainingText?: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string; // "Mom", "Dad", "Self", "Sister"
  avatar: string; // Initials or emoji
  color: string;
  isOnline: boolean;
  lastActive: string;
}

export interface FamilyRequest {
  id: string;
  item: string;
  requestedBy: string; // "Mom", "Dad", "Harsh", "Sister"
  assignedTo: string; // "Harsh"
  store: StoreType;
  status: 'Pending' | 'Bought' | 'Cancelled';
  date: string;
  rawVoiceInput?: string;
  notes?: string;
}

export interface TimelineEvent {
  id: string;
  date: string;
  dateHeader: string; // "Aug 20", "Aug 19", etc.
  relativeTime: string;
  emoji: string;
  title: string;
  description: string;
  type: 'bought' | 'reduced' | 'finished' | 'expired' | 'shopping_trip' | 'request_added' | 'scan';
}

export interface AISmartInsight {
  id: string;
  title: string;
  reason: string;
  category: 'saving' | 'habit' | 'expiry' | 'prediction';
  badge: string;
  actionable: boolean;
  ctaText?: string;
  impactAmount?: number; // e.g. save 180 INR
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  type: 'danger' | 'warning' | 'family' | 'shopping' | 'ai';
  isRead: boolean;
  actionUrl?: string;
}

export interface MonthlyEssential {
  id: string;
  name: string;
  brand: string;
  category: ItemCategory;
  quantity: string;
  typicalIntervalDays: number;
  lastPurchasedDate: string;
  nextExpectedDate: string;
  dueInDays: number;
  isPaused: boolean;
  priceEst: number;
}

export interface KitchenDiffItem {
  id: string;
  name: string;
  emoji: string;
  changeType: 'finished' | 'reduced' | 'present' | 'uncertain';
  description: string;
  previousQuantity: string;
  detectedQuantity: string;
  status: 'confirmed' | 'pending' | 'dismissed';
}
