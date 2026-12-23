<div align="center">

<img src="./assets/readme/gharloop_hero_banner.jpg" alt="GharLoop" width="100%" />

# GharLoop

**Your home. Always in sync.**

A shared household grocery and pantry tracking app concept built with **React Native** and **Expo**.

</div>

---

> **Note:** This repository is a **UI-only prototype** — there is no backend, database, or live AI/OCR API connected. All screens and flows run locally in-memory using mock data (`src/data/mockData.ts`) and React Context (`src/context/HouseholdContext.tsx`).

---

## About

**GharLoop** helps families keep track of what's already at home, what's about to expire, and what actually needs to be bought on the next grocery run — whether it's from D-Mart, Blinkit, Zepto, or a local kirana store.

<div align="center">
  <img src="./assets/readme/gharloop_loop_diagram.jpg" alt="GharLoop Household Loop" width="90%" />
</div>

Instead of starting a fresh grocery list every week, the app follows a simple loop: track what you buy, estimate how fast your household uses it, surface items before they go bad, and warn you in-store when you already have enough at home.

---

## Features

<div align="center">
  <img src="./assets/readme/gharloop_features_showcase.jpg" alt="GharLoop Features" width="100%" />
</div>

- **Home Brief & Use First:** Daily summary of items expiring soon, staples running low, and pending family requests.
- **Bill & Kitchen Scan (Simulated):** Walk through scanning a grocery bill to import items in bulk, setting expiry dates, or checking what changed on the shelf.
- **Buy / Don't Buy Check:** Quick barcode check in-store that flags duplicates (for example, skipping ketchup when two bottles are already at home).
- **Multi-Store Shopping List & In-Store Mode:** Organize items by store (*D-Mart, Blinkit, Zepto, Local Store*) with a focused checklist mode for shopping trips.
- **Family Requests & Voice Input (Simulated):** Add requests in natural Hinglish/English (e.g., *"Mummy, D-Mart jao toh Surf le aana"*) and assign them to family members.
- **Pantry Memory & Monthly Essentials:** View purchase history, estimated remaining stock, recurring monthly staples (*Atta, Dal, Rice, Oil*), and a timeline of household activity.

---

## Tech Stack

- **React Native** `0.86` + **Expo SDK** `57`
- **Expo Router** (file-based navigation)
- **TypeScript**
- **UI & Animations:** `lucide-react-native`, `react-native-reanimated`, `expo-linear-gradient`, `expo-glass-effect`, `expo-haptics`, `expo-image`, `expo-video`
- **State:** Local React Context (`HouseholdContext`) — no backend or external database

---

## Project Structure

```text
GharLoop/
├── app/                  # Screens & Expo Router navigation
│   ├── (tabs)/           # Home, Inventory, Scan Hub, Shopping, Family, Profile
│   ├── family/           # New request & request details
│   ├── product/          # Product detail & usage memory
│   └── scan/             # Bill, Expiry, Kitchen & Buy/Don't Buy flows
├── src/
│   ├── components/       # Reusable cards, scanner frame, overlays, toasts
│   ├── context/          # In-memory HouseholdContext state
│   ├── data/             # Sample Indian household mock data
│   ├── theme/            # Colors, typography, spacing & shadows
│   └── types/            # TypeScript models
└── assets/               # App icons, product images, and README visuals
```

---

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the Expo server**
   ```bash
   npx expo start
   ```

3. **Open the app**
   - Scan the QR code with **Expo Go** on Android or the Camera app on iOS.
   - Or press `a` for Android Emulator / `w` for Web.

---

<div align="center">

**GharLoop** — *Your home. Always in sync.*

Made with React Native & Expo · Licensed under [MIT](./LICENSE)

</div>
