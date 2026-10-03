# 🏠 GHARLOOP
### *Your home. Always in sync.*

**iQOO Hackathon 2026 Submission Prototype**

---

## 🌟 Executive Summary

**GharLoop** is an AI-powered shared household memory and grocery intelligence platform. 

It is **NOT** simply a grocery checklist or expiry notification tracker. GharLoop serves as a living, intelligent **"memory for the household"**, closing the loop across the entire life cycle of household essentials:

$$\text{BUY} \longrightarrow \text{REMEMBER} \longrightarrow \text{USE} \longrightarrow \text{NOTICE} \longrightarrow \text{PREDICT} \longrightarrow \text{SHOP} \longrightarrow \text{BUY AGAIN}$$

GharLoop automatically remembers:
- What was purchased across physical stores (D-Mart, Kirana) & quick-commerce (Blinkit, Zepto)
- What is currently in stock at home with estimated burn rates
- What is expiring soon and suggests recipes/uses before food waste happens
- What family members requested via voice/text in natural Hindi/English
- What recurring monthly staples (Atta, Rice, Dal, Oil, Detergent) are due for restock
- **The Marquee AI Feature — DON'T BUY Alerts:** Prevents buying duplicate items when sufficient stock exists at home (e.g. *"You already have 2 bottles of ketchup. Skip it to save ₹145"*).

---

## 📱 Complete Screen & Feature Architecture (26 Screens)

| # | Screen / Flow | Route | Description & Key Interactions |
|---|---|---|---|
| 1 | **Onboarding Flow** | `/onboarding` | 3-step interactive onboarding (*"Your home remembers"*, *"Scan once"*, *"Everyone stays in sync"*). |
| 2 | **Home Dashboard** | `/(tabs)` | Top greeting, Household Status, **HOME BRIEF** (4 actionable alerts), **Use First** carousel, **Running Low**, **Family Requests** card, **Next Recommended Trip**, AI Tip of the Day. |
| 3 | **AI Household Brief** | `/today-brief` | Deep timeline intelligence with transparent **"Why am I seeing this?"** explanation modals. |
| 4 | **Inventory System** | `/(tabs)/inventory` | Search, filter tabs (*All, Expiring, Low Stock, Fresh, Finished*), Category pills, smart status badges (*USE SOON, RUNNING LOW, ENOUGH*), Quick Kitchen Scan trigger. |
| 5 | **Product Detail & Memory** | `/product/[id]` | Consumption analytics, burn rate (*"Purchased 5d ago, lasts ~10d, 40% left"*), **Mark as Finished** action (auto-queues restock & logs timeline event). |
| 6 | **Scan Center Hub** | `/scan` | Central scan hub with 5 dedicated camera modalities. |
| 7 | **Bill Scan & AI Grouping** | `/scan/bill` | Camera viewfinder → AI multi-step OCR parsing → **14 Indian groceries detected** → One-tap inventory batch import. |
| 8 | **Two-Step Expiry Wizard** | `/scan/expiry` | Sequential camera wizard stepping through items to lock in expiry dates. |
| 9 | **Quick Kitchen Scan** | `/scan/kitchen` | Camera capture → AI visual diff engine → **"3 changes detected"** (Bread finished, Milk 2→1, Dal level check) → Confirm/Dismiss actions. |
| 10 | **What Changed Timeline** | `/what-changed` | Visual delta of household consumption since last scan. |
| 11 | **Multi-Store Shopping List** | `/(tabs)/shopping` | Store switcher (*D-Mart, Blinkit, Zepto, Local Store*), sections for *Must Buy, Running Low, Mom Requested, Monthly Essentials*, and **DON'T BUY** warnings. |
| 12 | **In-Store Shopping Mode** | `/shopping-mode` | Immersive walking mode with item-by-item focus, live progress bar, quick *"Bought"* check-off, barcode verification, and trip completion summary. |
| 13 | **Buy / Don't Buy Scanner** | `/scan/buy-check` | In-store barcode scanner with live AI verdicts (e.g. ⛔ **DON'T BUY Ketchup** vs ✅ **BUY Detergent**). |
| 14 | **Monthly Essentials Routine** | `/monthly-essentials` | Auto-cycling scheduler for Indian household staples (Atta, Rice, Dal, Oil, Sugar) with interval tracking and pause/resume controls. |
| 15 | **Our Home & Family Sync** | `/(tabs)/family` | Real-time member status avatars (*Mom, Dad, Harsh, Ananya*), active request queue, and voice AI shortcut. |
| 16 | **Family Request Creation** | `/family/new-request` | Voice & text input simulation with natural language parser (*"Mummy, D-Mart jao toh Surf le aana"* → Item, Requester, Store, Assignee). |
| 17 | **Request Detail & Actions** | `/family/request/[id]` | Request breakdown, assignment status, Mark Bought, and Reassign actions. |
| 18 | **Notification Center** | `/notifications` | Intelligent, non-spammy household alert stream with unread filters and Mark All Read. |
| 19 | **Ask GharLoop AI Assistant** | `/ask-gharloop` | Conversational assistant grounded in real household inventory with suggestion chips and voice input. |
| 20 | **Household Memory Timeline** | `/memory` | Complete chronological log of groceries bought, consumed, reduced, and expired over time. |
| 21 | **Smart Insights & Patterns** | `/smart-insights` | Behavioral AI insights (*"Weekend milk surge"*, *"42-day detergent cycle"*, *"Sunday morning bakery habit"*). |
| 22 | **Profile & Settings** | `/(tabs)/profile` | Household profile, primary grocery manager info, system links, and demo reset. |
| 23 | **Empty States** | Embedded | Friendly empty states for zero-state inventories, shopping lists, and notifications. |
| 24 | **AI Multi-Step Processing** | `AIThinkingOverlay` | High-polish animated indicators explaining genuine AI reasoning phases. |
| 25 | **Confirmation Feedback** | `Toast` | Global interactive floating notification toasts for all CRUD operations. |
| 26 | **Notification Toggles** | `/(tabs)/profile` | Granular toggles for Expiry alerts, Low stock, Family requests, Monthly reminders, and AI tips. |

---

## 🎨 Design System

- **Primary Brand:** `#315C4C` (Deep Sage / Forest Green)
- **Soft Accent Background:** `#EAF3EE` (Soft Sage)
- **Base Background:** `#F7F6F1` (Warm Off-White)
- **Surfaces & Cards:** `#FFFFFF` (Crisp White with subtle borders and 8px spacing system)
- **Primary Text:** `#1D2421` (Deep Forest Charcoal)
- **Secondary Text:** `#66716C` (Sage Slate)
- **Attention / Don't Buy Action:** `#D97745` (Warm Terracotta Orange)
- **Danger / Expiry Alert:** `#D95C5C` (Soft Crimson)
- **Warning / Low Stock:** `#E6A23C` (Amber Ochre)
- **Success / In-Stock:** `#4C8C68` (Leaf Green)

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v18 or higher)
- Expo Go App on Android/iOS **OR** Android Studio Emulator / iOS Simulator

### 1. Install Dependencies
```bash
npm install
```

### 2. Launch the Expo Development Server
```bash
npx expo start
```

### 3. Open on Mobile Device
- Scan the QR code in your terminal using the **Expo Go** app on your Android device (or Camera app on iOS).
- Press `a` in the terminal for Android Emulator or `w` for Web Preview.

---

## 🧪 Comprehensive Hackathon Demo Path

To experience the complete AI loop during presentation:

1. **Onboarding (`/onboarding`):** Swipe through the 3 paradigm slides and tap **Get Started**.
2. **Home Dashboard (`/`):** Notice the **HOME BRIEF** showing 2 expiring items, 3 running low, and the **AI Tip: Skip Ketchup**.
3. **Scan Bill (`/scan/bill`):** Tap the center floating **Scan** button → choose **Scan a Bill** → tap **Capture** → observe multi-step AI OCR → see 14 Indian groceries → tap **Add to Inventory**.
4. **Two-Step Expiry Wizard (`/scan/expiry`):** Step through Cheese (*Aug 21*) and Milk (*Aug 23*) → tap **Save & Finish**.
5. **Inventory (`/inventory`):** Search for *"Milk"* or filter by *"Expiring"*. Tap **Amul Cheese** → inspect **Household Memory** stats → tap **Mark as Finished** → notice instant auto-queueing to shopping list!
6. **Shopping List (`/shopping`):** Select **D-Mart** → inspect the marquee **DON'T BUY (Enough Stock at Home)** warning for Ketchup with full rationale.
7. **In-Store Shopping Mode (`/shopping-mode`):** Tap **Start Shopping Mode** → walk through items one by one → tap **Bought** → verify live progress and ₹ estimate → complete trip.
8. **Quick Kitchen Scan (`/scan/kitchen`):** Tap **Capture** → view AI diff (*Bread finished, Milk 2→1*) → tap **Confirm Change**.
9. **Buy / Don't Buy Scanner (`/scan/buy-check`):** Test scan **Ketchup** (Verdict: ⛔ **DON'T BUY - Save ₹145**) and **Detergent** (Verdict: ✅ **BUY IMMEDIATELY**).
10. **Family Request Voice AI (`/family/new-request`):** Tap the voice sample *"Mummy, D-Mart jao toh Surf le aana"* → review AI parser preview → tap **Add Request**.
11. **Ask GharLoop (`/ask-gharloop`):** Ask *"What should we use first?"* or *"Do we have ketchup?"* and watch AI respond with context-grounded household data.
12. **Household Memory & Insights (`/memory` & `/smart-insights`):** View the continuous chronological history log and weekly consumption surge patterns.

---

## 🛠️ Technology Stack
- **Framework:** React Native + Expo SDK 54
- **Routing:** Expo Router (File-based navigation)
- **Language:** TypeScript
- **Iconography:** Lucide Icons (`lucide-react-native`)
- **State Management:** Reactive React Context (`HouseholdContext`) with zero backend/database dependencies
- **Platform Support:** Modern Android & iOS phones with full Safe Area support

---

*GharLoop — Built with ❤️ for iQOO Hackathon 2026.*
