<div align="center">

<img src="./assets/readme/gharloop_hero_banner.jpg" alt="GharLoop Hero Banner" width="100%" />

# 🏠 GharLoop

### *Your home. Always in sync.*

**AI-Powered Shared Household Memory & Grocery Intelligence — Interactive UI Prototype**

[![Expo SDK](https://img.shields.io/badge/Expo_SDK-57-315C4C?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React_Native-0.86-234438?style=for-the-badge&logo=react&logoColor=white)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-437763?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Status](https://img.shields.io/badge/Scope-UI_%2F_Frontend_Prototype_Only-D97745?style=for-the-badge)](#%EF%B8%8F-prototype-scope--ui-only-disclaimer)

*Built for **iQOO Hackathon 2026***

</div>

---

> [!IMPORTANT]
> ### ⚠️ Prototype Scope — UI / Frontend Only
> **This repository contains the complete interactive mobile UI/UX prototype for GharLoop — no backend, database, cloud sync, or live AI/OCR APIs are connected.**
>
> - **Zero Backend:** All screens, flows, and interactions run 100% locally on-device using in-memory React Context ([`HouseholdContext.tsx`](./src/context/HouseholdContext.tsx)) and realistic Indian household mock datasets ([`mockData.ts`](./src/data/mockData.ts)).
> - **Simulated AI & Hardware Flows:** Bill OCR scanning, shelf/kitchen visual diffing, barcode Buy/Don't Buy verdicts, Hinglish voice request parsing, and the Ask GharLoop assistant are simulated client-side with multi-step thinking overlays (`AIThinkingOverlay`) to demonstrate the complete end-to-end user experience.
> - **Demo Reset:** You can reset all modified state back to the initial demo dataset anytime from **Profile & Settings**.

---

## 🌟 Executive Summary

**GharLoop** is an AI-powered shared household memory and grocery intelligence platform designed for modern Indian homes.

Rather than being another static grocery checklist or expiry reminder app, GharLoop acts as a living **"memory for the household"** — closing the entire loop of everyday essentials from purchase to consumption to smart restocking.

<div align="center">
  <img src="./assets/readme/gharloop_loop_diagram.jpg" alt="GharLoop Closed-Loop Household Memory Cycle" width="92%" />
</div>

### What GharLoop Solves
- **Multi-Channel Purchase Tracking:** Remembers items bought across physical stores (*D-Mart*, *Local Store / Kirana*) and quick-commerce (*Blinkit*, *Zepto*).
- **Live Burn-Rate & Stock Memory:** Estimates remaining quantities, typical duration days, and predicted run-out dates for every item at home.
- **Zero-Waste Expiry Intelligence:** Surfaces *Use First* alerts before dairy, produce, or packaged staples expire.
- **Natural Hinglish Family Sync:** Captures family requests via simulated voice/text (e.g., *"Mummy, D-Mart jao toh Surf le aana"*).
- **The Marquee Feature — ⛔ DON'T BUY Alerts:** Prevents duplicate purchases in-store when sufficient stock already exists at home (e.g., *"You already have 2 bottles of ketchup. Skip it to save ₹145"*).

---

## ✨ Key Experience Highlights

<div align="center">
  <img src="./assets/readme/gharloop_features_showcase.jpg" alt="GharLoop Core Features Showcase" width="100%" />
</div>

1. **Bill Scan OCR (`/scan/bill`):** Camera viewfinder with multi-step AI processing that parses a grocery receipt into **14 Indian groceries** for one-tap batch inventory import.
2. **Buy / Don't Buy Barcode Check (`/scan/buy-check`):** Instant in-store verdict engine — warns ⛔ **DON'T BUY** when stock exists at home, or ✅ **BUY** when an item is running low or requested by family.
3. **Family Voice Sync (`/family/new-request`):** Converts natural Hindi/English voice phrases into structured requests with item, requester, preferred store, and assignee.
4. **Household Memory & Burn-Rate (`/product/[id]` & `/memory`):** Tracks purchase dates, consumption percentages, and a chronological timeline of every household event.

---

## 📱 Complete Screen & Route Architecture

### Bottom Tab Navigation (`app/(tabs)/_layout.tsx`)
| Tab | Route | Highlights |
|---|---|---|
| **Home** | `/(tabs)` | Greeting, Household Status, **HOME BRIEF** alerts, *Use First* carousel, *Running Low*, *Family Requests*, *Next Recommended Trip*, AI Tip of the Day |
| **Inventory** | `/(tabs)/inventory` | Search, status filters (*All, Expiring, Low Stock, Fresh, Finished*), category pills, smart badges (*USE SOON, RUNNING LOW, ENOUGH*), Quick Kitchen Scan trigger |
| **Scan** *(Center FAB)* | `/scan` | Elevated center action launching the 5-mode Scan Center Hub |
| **Shopping** | `/(tabs)/shopping` | Store switcher (*D-Mart, Blinkit, Zepto, Local Store*), priority sections (*Must Buy, Running Low, Mom Requested, Monthly Essentials*), and **DON'T BUY** warnings |
| **Family** | `/(tabs)/family` | Member status avatars (*Mom, Dad, Harsh, Ananya*), active request queue, and voice AI request shortcut |

### Full Screen & Modal Flows (`app/`)
| # | Screen / Flow | Route | Purpose & Interactions |
|---|---|---|---|
| 1 | **Onboarding** | `/onboarding` | 3-step interactive intro (*"Your home remembers"*, *"Scan once"*, *"Everyone stays in sync"*) |
| 2 | **AI Household Brief** | `/today-brief` | Deep timeline intelligence with transparent *"Why am I seeing this?"* explanation sheet |
| 3 | **Product Detail & Memory** | `/product/[id]` | Burn-rate analytics, remaining %, and **Mark as Finished** (auto-queues restock + logs timeline event) |
| 4 | **Scan Center Hub** | `/scan` | Unified hub for Bill Scan, Expiry Wizard, Kitchen Scan, and Buy/Don't Buy Check |
| 5 | **Bill Scan & Grouping** | `/scan/bill` | Simulated OCR pipeline → 14 parsed Indian groceries → one-tap inventory import |
| 6 | **Two-Step Expiry Wizard** | `/scan/expiry` | Guided camera flow to lock in expiry dates for newly scanned items |
| 7 | **Quick Kitchen Scan** | `/scan/kitchen` | Visual diff engine detecting shelf changes (*Bread finished, Milk 2→1*) with Confirm/Dismiss |
| 8 | **Buy / Don't Buy Scanner** | `/scan/buy-check` | Live barcode check with instant ⛔ **DON'T BUY** vs ✅ **BUY** verdicts |
| 9 | **What Changed** | `/what-changed` | Visual delta of household consumption since the last kitchen scan |
| 10 | **In-Store Shopping Mode** | `/shopping-mode` | Immersive item-by-item walking checklist with live progress bar, ₹ total, and trip completion |
| 11 | **Monthly Essentials** | `/monthly-essentials` | Recurring cycle scheduler for Indian staples (*Atta, Rice, Dal, Oil, Sugar*) with pause/resume |
| 12 | **New Family Request** | `/family/new-request` | Voice & text simulator with Hinglish natural-language parser preview |
| 13 | **Request Detail** | `/family/request/[id]` | Request breakdown, assignment status, Mark Bought, and Reassign actions |
| 14 | **Ask GharLoop AI** | `/ask-gharloop` | Conversational assistant grounded in current mock household inventory with prompt chips |
| 15 | **Household Memory Timeline** | `/memory` | Chronological log of groceries bought, consumed, reduced, and expired |
| 16 | **Smart Insights & Patterns** | `/smart-insights` | Behavioral insights (*"Weekend milk surge"*, *"42-day detergent cycle"*) |
| 17 | **Notification Center** | `/notifications` | Non-spammy household alert stream with unread filter and Mark All Read |
| 18 | **Profile & Settings** | `/(tabs)/profile` & `/profile` | Household profile, granular notification toggles, and **Reset to Demo Data** |

---

## 🎨 Design System

Defined in [`src/theme/index.ts`](./src/theme/index.ts):

| Token | Hex | Usage |
|---|---|---|
| `primary` | `#315C4C` | Deep Sage / Forest Green — Primary brand & active states |
| `primarySoft` | `#EAF3EE` | Soft Sage — Tinted cards, pills, and highlights |
| `background` | `#F7F6F1` | Warm Off-White — App canvas background |
| `surface` | `#FFFFFF` | Crisp White — Elevated cards & sheets |
| `textPrimary` | `#1D2421` | Deep Forest Charcoal — Headings & primary copy |
| `textSecondary` | `#66716C` | Sage Slate — Supporting labels & metadata |
| `attention` | `#D97745` | Warm Terracotta — **DON'T BUY** alerts & key CTAs |
| `danger` | `#D95C5C` | Soft Crimson — Expiry & critical alerts |
| `warning` | `#E6A23C` | Amber Ochre — Running low indicators |
| `success` | `#4C8C68` | Leaf Green — Fresh / in-stock / verified states |

---

## 🗂️ Project Structure

```text
GharLoop/
├── app/                        # Expo Router file-based screens & layouts
│   ├── (tabs)/                 # Main 5-tab navigation (Home, Inventory, Scan, Shopping, Family) + Profile
│   ├── family/                 # New request & request detail flows
│   ├── product/[id].tsx        # Product memory & burn-rate detail
│   ├── scan/                   # Bill, Expiry, Kitchen & Buy/Don't Buy scanner flows
│   └── *.tsx                   # Onboarding, Today Brief, Shopping Mode, Memory, Ask GharLoop, Insights, etc.
├── src/
│   ├── components/             # Reusable UI components (Cards, CameraScanFrame, AIThinkingOverlay, Toast, etc.)
│   ├── context/                # HouseholdContext.tsx (local in-memory state & actions)
│   ├── data/                   # mockData.ts (curated Indian grocery & family demo data)
│   ├── theme/                  # Colors, typography, spacing, shadows, border radii
│   └── types/                  # TypeScript interfaces for inventory, shopping, family & timeline
├── assets/
│   ├── images/                 # App icons, product thumbnails, avatars, banners
│   ├── readme/                 # Generated README visual assets
│   └── videos/                 # Splash/intro media
├── app.json                    # Expo configuration
└── package.json                # Dependencies & scripts
```

---

## 🛠️ Technology Stack

- **Framework:** React Native `0.86.3` + Expo SDK `57` (`~57.0.18`)
- **Navigation:** Expo Router (`~57.0.17`) with typed routes
- **Language:** TypeScript (`~6.0.3`)
- **UI & Visuals:** `lucide-react-native`, `expo-glass-effect`, `expo-linear-gradient`, `expo-image`, `expo-video`, `@expo/ui`
- **Motion & Feedback:** `react-native-reanimated` (`4.5.1`), `react-native-gesture-handler`, `expo-haptics`
- **State Management:** Local React Context (`HouseholdContext`) — **UI-only, zero backend/database dependencies**

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18+
- **Expo Go** on Android/iOS **or** Android Studio Emulator / iOS Simulator

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Expo Dev Server
```bash
npx expo start
```

### 3. Run on Your Device
- Scan the QR code in your terminal with **Expo Go** (Android) or the **Camera** app (iOS).
- Or press `a` for Android Emulator / `w` for Web preview.

---

## 🧪 Suggested Demo Walkthrough

1. **Onboarding (`/onboarding`):** Swipe through the 3 intro slides and tap **Get Started**.
2. **Home Dashboard (`/`):** Check **HOME BRIEF** for expiring items, running-low staples, and the **Skip Ketchup** tip.
3. **Scan Bill (`/scan/bill`):** Tap the center **Scan** button → **Scan a Bill** → **Capture** → watch the simulated AI OCR import 14 Indian groceries.
4. **Expiry Wizard (`/scan/expiry`):** Step through Cheese and Milk expiry dates → **Save & Finish**.
5. **Inventory (`/(tabs)/inventory`):** Filter by *Expiring*, open **Amul Cheese**, inspect **Household Memory**, and tap **Mark as Finished** to see it auto-queue on the shopping list.
6. **Shopping List (`/(tabs)/shopping`):** Switch to **D-Mart** and inspect the **DON'T BUY** warning for Ketchup.
7. **In-Store Shopping Mode (`/shopping-mode`):** Start shopping mode, check off items one by one, and complete the trip.
8. **Quick Kitchen Scan (`/scan/kitchen`):** Capture and confirm/dismiss the detected shelf changes.
9. **Buy / Don't Buy (`/scan/buy-check`):** Test scanning **Ketchup** (⛔ *DON'T BUY — Save ₹145*) vs **Detergent** (✅ *BUY*).
10. **Voice Request (`/family/new-request`):** Try the sample *"Mummy, D-Mart jao toh Surf le aana"* and see the parsed request preview.
11. **Ask GharLoop (`/ask-gharloop`):** Ask *"What should we use first?"* or *"Do we have ketchup?"*
12. **Memory & Insights (`/memory` & `/smart-insights`):** Explore the household event log and weekly consumption patterns.

---

<div align="center">

*GharLoop — Built with ❤️ for **iQOO Hackathon 2026** (UI / Frontend Prototype).*

</div>
