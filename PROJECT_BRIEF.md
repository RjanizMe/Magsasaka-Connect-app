# 🌾 Magsasaka Connect — Complete Project Brief
> **Last updated:** March 2026  
> **Status:** UI complete — Strapi API integration is next  
> **For:** Handing off to a new Claude conversation without losing any context

---

## Table of Contents
1. [What This App Is](#1-what-this-app-is)
2. [Tech Stack](#2-tech-stack)
3. [Project Folder Structure](#3-project-folder-structure)
4. [Strapi Backend Setup](#4-strapi-backend-setup)
5. [Frontend Setup](#5-frontend-setup)
6. [All Reusable Components](#6-all-reusable-components)
7. [All Screens Built](#7-all-screens-built)
8. [Navigation Architecture](#8-navigation-architecture)
9. [AuthContext — Shared State](#9-authcontext--shared-state)
10. [Design System & WCAG Rules](#10-design-system--wcag-rules)
11. [Key UX Decisions Made](#11-key-ux-decisions-made)
12. [Current Mock Data](#12-current-mock-data)
13. [What Still Needs to Be Done](#13-what-still-needs-to-be-done)
14. [Strapi Integration Plan](#14-strapi-integration-plan)
15. [How to Continue in a New Claude Chat](#15-how-to-continue-in-a-new-claude-chat)

---

## 1. What This App Is

**Magsasaka Connect** ("Magsasaka" = Filipino for farmer) is a direct farm-to-buyer marketplace that removes middlemen between Filipino farmers and buyers. Farmers list produce, set their own prices, and manage orders. Buyers browse, filter, and order directly.

### The Problem
Filipino farmers earn only 20–30% of the final retail price. The rest goes to middlemen and traders.

### The Solution
A mobile marketplace where farmers list directly, buyers order directly. No traders. No markups.

### User Roles
| Role | What they do |
|------|-------------|
| 🌾 Farmer | List produce, manage stock/pricing, view and update incoming orders, access platform analytics. Also acts as platform manager. |
| 🛒 Buyer | Browse listings, filter by category, view product detail, place orders, track order status. |

### Order Status Flow
```
Pending → Confirmed → Ready → Completed
```

---

## 2. Tech Stack

| Layer | Technology | Notes |
|-------|-----------|-------|
| Frontend | React Native (Expo) with Expo Router | File-based routing |
| Styling | NativeWind (Tailwind CSS for RN) | v4 |
| Backend | Strapi (TypeScript) | v5 |
| Database | SQLite (Strapi default) | Built-in, no setup needed |
| Auth | Strapi built-in JWT | Role-based: Farmer, Buyer |
| Image Upload | Cloudinary (free tier) | Both Strapi provider + RN SDK |
| Navigation | Expo Router (built on React Navigation) | Bottom tabs + stack |
| Forms | react-hook-form | Installed, not yet wired everywhere |
| HTTP | Axios | Installed, not yet used |
| Storage | @react-native-async-storage/async-storage | For JWT persistence |
| Icons | @expo/vector-icons (Feather, FontAwesome, Fontisto, Foundation) | Already used in tabs |

---

## 3. Project Folder Structure

```
magsasaka_connect/
├── frontend/                          ← React Native Expo app
│   ├── app/                           ← Expo Router screens (file = route)
│   │   ├── _layout.tsx                ← Root layout, wraps AuthProvider
│   │   ├── index.tsx                  ← Splash screen + learn more carousel
│   │   ├── role-select.tsx            ← Choose Farmer or Buyer
│   │   ├── (farmer-setup)/
│   │   │   ├── _layout.tsx            ← Stack layout for setup
│   │   │   ├── step-1.tsx             ← Name, farm name, phone
│   │   │   ├── step-2.tsx             ← Location, map pin, farm photo
│   │   │   └── step-3.tsx             ← What do you grow? (categories)
│   │   ├── (farmer)/
│   │   │   ├── _layout.tsx            ← Bottom tabs: Home/Orders/Reports/Listings
│   │   │   ├── home.tsx               ← Dashboard with earnings, recent orders
│   │   │   ├── orders.tsx             ← Incoming orders with filter pills
│   │   │   ├── reports.tsx            ← GMV, metrics, buyer leaderboard
│   │   │   └── listings.tsx           ← My produce listings (CRUD)
│   │   └── (buyer)/
│   │       ├── _layout.tsx            ← Bottom tabs: Browse/My Orders
│   │       ├── feed.tsx               ← Marketplace browse + product detail
│   │       └── my-orders.tsx          ← Order history (requires login)
│   ├── src/
│   │   ├── api/                       ← (empty — Strapi calls go here next)
│   │   ├── components/                ← All reusable components (see Section 6)
│   │   ├── constants/
│   │   │   └── api.ts                 ← API_URL = 'http://YOUR_IP:1337/api'
│   │   └── context/
│   │       └── AuthContext.tsx        ← JWT, user, orders — shared state
│   ├── assets/
│   ├── global.css                     ← NativeWind global styles
│   ├── package.json
│   ├── tailwind.config.js
│   ├── nativewind-env.d.ts
│   └── tsconfig.json
│
└── mcbackend/                         ← Strapi backend
    ├── config/
    │   ├── plugins.ts                 ← Cloudinary upload config
    │   ├── database.ts
    │   └── server.ts
    ├── src/
    │   └── api/                       ← Strapi auto-generates content type APIs here
    ├── .env                           ← Secrets (never commit this)
    └── package.json
```

---

## 4. Strapi Backend Setup

### Already Done
- Strapi installed and running at `http://localhost:1337`
- Cloudinary provider installed: `@strapi/provider-upload-cloudinary`
- `config/plugins.ts` configured for Cloudinary
- `.env` has real Cloudinary credentials

### Content Types Created

#### Listing
| Field | Type | Notes |
|-------|------|-------|
| name | Short text | Required |
| description | Long text | |
| price | Number (integer) | Required |
| unit | Short text | bundle, kg, piece, box, sack |
| quantity | Number (integer) | Required |
| category | Enumeration | Leafy, Fruit veg, Root crop, Legume, Herb, Other |
| photo | Media (single) | Cloudinary |
| farmer | Relation → User (users-permissions) | Many-to-one |

#### Order
| Field | Type | Notes |
|-------|------|-------|
| quantity | Number (integer) | Required |
| total | Number (integer) | |
| status | Enumeration | pending, confirmed, ready, completed |
| preference | Enumeration | pickup, delivery |
| delivery_address | Short text | Optional |
| listing | Relation → Listing | Many-to-one |
| buyer | Relation → User (users-permissions) | Many-to-one |

### Important Relation Notes
- Always use **User (from: users-permissions)** NOT User (from: admin)
- All relations are **Many-to-one** — many listings/orders belong to one user

### Roles Setup (Settings → Users & Permissions → Roles)
- **Farmer role** — create/read/update/delete own listings, read/update own orders
- **Buyer role** — read all listings, create orders, read own orders
- **Important:** "own only" enforcement must be done in Strapi controller/policy, not just frontend

### Cloudinary Config (`mcbackend/config/plugins.ts`)
```typescript
import type { Core } from '@strapi/strapi';

export default ({ env }: Core.Config.Shared.ConfigParams) => ({
  upload: {
    config: {
      provider: 'cloudinary',
      providerOptions: {
        cloud_name: env('CLOUDINARY_NAME'),
        api_key: env('CLOUDINARY_KEY'),
        api_secret: env('CLOUDINARY_SECRET'),
      },
      actionOptions: {
        upload: {},
        uploadStream: {},
        delete: {},
      },
    },
  },
});
```

### `.env` template (`mcbackend/.env`)
```
HOST=0.0.0.0
PORT=1337
APP_KEYS=...
API_TOKEN_SALT=...
ADMIN_JWT_SECRET=...
TRANSFER_TOKEN_SALT=...
ENCRYPTION_KEY=...
DATABASE_CLIENT=sqlite
DATABASE_FILENAME=.tmp/data.db
JWT_SECRET=...
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_KEY=your_api_key
CLOUDINARY_SECRET=your_api_secret
```

---

## 5. Frontend Setup

### Key packages in `package.json`
```json
{
  "main": "expo-router/entry",
  "dependencies": {
    "expo": "~54.0.33",
    "expo-router": "~6.0.23",
    "react-native": "0.81.5",
    "nativewind": "^4.2.3",
    "tailwindcss": "^3.4.17",
    "@react-navigation/native": "^7.1.34",
    "@react-navigation/native-stack": "^7.14.6",
    "@react-navigation/bottom-tabs": "^7.15.6",
    "@react-native-async-storage/async-storage": "2.2.0",
    "axios": "^1.13.6",
    "expo-image-picker": "~17.0.10",
    "react-hook-form": "^7.71.2",
    "react-native-safe-area-context": "~5.6.0",
    "react-native-screens": "~4.16.0",
    "react-native-gesture-handler": "~2.28.0",
    "react-native-reanimated": "~4.1.1",
    "cloudinary-react-native": "latest"
  }
}
```

### `src/constants/api.ts`
```typescript
// Replace with your machine's local IP (run ipconfig/ifconfig)
// Use IP not localhost — localhost won't work on physical device/emulator
export const API_URL = 'http://192.168.x.x:1337/api';
```

### `app/_layout.tsx`
```typescript
import { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { Stack, router } from 'expo-router';
import { AuthProvider, useAuth } from '../src/context/AuthContext';
import '../global.css';

function RootNavigator() {
  const { user, token, isLoading } = useAuth();
  useEffect(() => {
    if (isLoading) return;
    if (token && user) {
      router.replace(user.role === 'farmer' ? '/(farmer)/home' : '/(buyer)/feed');
    }
  }, [isLoading, token, user]);
  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#166534' }}>
        <ActivityIndicator color="#FFFFFF" size="large" />
      </View>
    );
  }
  return <Stack screenOptions={{ headerShown: false }} />;
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}
```

---

## 6. All Reusable Components

All located in `frontend/src/components/`

### `StatusBadge.tsx`
Displays colored order status pill (Pending/Confirmed/Ready/Completed).  
**Used in:** Home, Orders, Reports (farmer), My Orders (buyer)  
**Props:** `{ status: string }`  
**Also exports:** `STATUS_LABELS` record

### `ScreenHeader.tsx`
Top bar for every screen. Uses `useSafeAreaInsets` for proper padding.  
**Props:** `{ title, backLabel?, onBack?, right? }`  
- No `backLabel` → left-aligned title + right slot
- With `backLabel` → back button left, centered title, right slot
- Always 44px min touch target on back button

### `AvatarButton.tsx`
Circular initials button used in top bars (Google Maps style profile trigger).  
**Props:** `{ initials, onPress, bgColor?, textColor? }`  
- Farmer: amber background (`#FBBF24`), dark text
- Buyer: green background (`#16A34A`), white text

### `EmptyState.tsx`
Centered empty screen with emoji, title, subtitle, optional CTA button.  
**Props:** `{ emoji, title, subtitle, buttonLabel?, buttonVariant?, onPress? }`

### `PrimaryButton.tsx`
All buttons in the app. Height always 56px. Supports disabled state.  
**Props:** `{ label, onPress, variant?, disabled?, style? }`  
**Variants:** `green` (default) | `amber` | `ghost` | `danger`

### `FormInput.tsx`
All text inputs. Height 56px, 16px font, inline error + hint support.  
**Props:** `{ label, value, onChangeText, placeholder?, error?, hint?, keyboardType?, multiline?, optional?, secureTextEntry?, autoFocus? }`

### `FarmerProfileModal.tsx`
Bottom sheet modal for farmer profile (Google Maps style).  
Triggered by avatar button in Home and Listings top bars.  
**Props:** `{ visible, onClose, farmerName?, farmName?, farmLoc?, phone?, produceFocus? }`  
Contains: farm details, Edit farm profile → goes to setup step-1, Sign out

### `BuyerProfileModal.tsx`
Bottom sheet modal for buyer profile.  
Triggered by avatar button in Feed and My Orders top bars.  
**Props:** `{ visible, onClose, name?, phone?, address?, ordersCount?, onEditContact?, onSignOut? }`  
Contains: contact details, Edit contact info, Sign out

### `AuthSheet.tsx`
Bottom sheet for buyer register/login. Used in Feed (place order) and My Orders (log in to see history).  
**Key feature:** Name field always rendered but invisible in login mode — prevents height jump between modes.  
Uses `useSafeAreaInsets` for proper bottom padding.  
Now wired to `AuthContext` — calls `login()` on success.  
**Props:** `{ visible, onClose, onSuccess, initialMode? }`  
**Modes:** `register` | `login` (toggle with clear green/gray buttons)

### `FarmerAuthSheet.tsx`
Bottom sheet for farmer login (returning farmers).  
Triggered from role-select screen.  
**Props:** `{ visible, onClose, onSuccess }`  
On success: calls `login()` from AuthContext, then routes to `/(farmer)/home`

### `ConfirmModal.tsx`
Centered modal for destructive confirmations (delete listing).  
**Props:** `{ visible, title, message, confirmLabel?, cancelLabel?, onConfirm, onCancel, destructive? }`  
- `destructive=true` → red confirm text + trash icon

---

## 7. All Screens Built

### Shared / Auth Screens
| File | Description |
|------|-------------|
| `app/index.tsx` | Splash screen. Auto-navigates based on saved token. "Get started" → role-select. "Learn more" → 3-slide onboarding carousel (inline state). |
| `app/role-select.tsx` | Choose Farmer or Buyer. Farmer card has TWO options: "New here? Set up your farm" → step-1, "Already have an account? Log in" → FarmerAuthSheet. Buyer card → feed directly. |

### Farmer Setup (runs once, first time only)
| File | Description |
|------|-------------|
| `(farmer-setup)/step-1.tsx` | Full name, farm name, phone. Validates all required. Passes params to step-2. |
| `(farmer-setup)/step-2.tsx` | Province/city location, map pin placeholder, farm photo placeholder. Location required. |
| `(farmer-setup)/step-3.tsx` | What do you grow? Multi-select category grid. No required selection. → routes to `/(farmer)/home` |

### Farmer Tabs (4 tabs: Home · Orders · Reports · Listings)
| File | Description |
|------|-------------|
| `(farmer)/home.tsx` | Green greeting header, 2 stat pills (Pending/Listings), full-width earnings banner with fmtMoney(). Pending notice. "View incoming orders" button. Recent orders list. Avatar triggers FarmerProfileModal. |
| `(farmer)/orders.tsx` | Filter pills (All/Pending/Confirmed/Ready/Completed). Order cards with Confirm/Mark ready/Mark complete buttons. Completed shows green pill. State managed locally (will be Strapi later). |
| `(farmer)/reports.tsx` | GMV hero banner (dark green). 4 metric cards (Total orders, Active listings, Stock remaining, Total buyers). Order breakdown with progress bars. Buyer leaderboard sorted by spend. Recent activity feed. |
| `(farmer)/listings.tsx` | Avatar top bar. Empty state has single CTA. When listings exist: amber "Add new listing" button above cards. Cards have thumbnail emoji, price pill, stock badge, inline Edit+Delete buttons. Edit/Delete open modal and ConfirmModal respectively. FarmerProfileModal included. |

### Buyer Tabs (2 tabs: Browse · My Orders)
| File | Description |
|------|-------------|
| `(buyer)/feed.tsx` | Clean search bar (plain TextInput, gray bg). Category filter pills. Listing cards (tap → product detail modal). Detail modal has custom back button row (no overlap). Qty picker, pickup/delivery preference, inline delivery address error. "Place order" → AuthSheet if not logged in. Order confirmation is a modern centered modal with green top band. Avatar triggers BuyerProfileModal. All state from AuthContext. |
| `(buyer)/my-orders.tsx` | 3 states: (1) Not logged in → "Log in" button + friendly note for new users. (2) Logged in, no orders → "Browse listings" CTA. (3) Logged in, has orders → order cards + status guide. Reads orders from AuthContext (same source as feed.tsx). Avatar triggers BuyerProfileModal. |

---

## 8. Navigation Architecture

```
app/
├── index.tsx                    ← Splash (checks AsyncStorage for saved token)
├── role-select.tsx              ← Role selector
│
├── (farmer-setup)/              ← Stack — runs once on first login
│   ├── _layout.tsx              ← Stack.Navigator, headerShown: false
│   ├── step-1.tsx
│   ├── step-2.tsx
│   └── step-3.tsx
│
├── (farmer)/                    ← Bottom tabs
│   ├── _layout.tsx              ← 4 tabs: Home · Orders · Reports · Listings
│   │                               Tab height: 80px, icons: Feather/Fontisto/Foundation
│   ├── home.tsx
│   ├── orders.tsx
│   ├── reports.tsx
│   └── listings.tsx
│
└── (buyer)/                     ← Bottom tabs
    ├── _layout.tsx              ← 2 tabs: Browse · My Orders
    │                               Tab height: 80px, icons: Feather/FontAwesome
    ├── feed.tsx
    └── my-orders.tsx
```

### Navigation rules
- `router.replace()` — use for auth transitions (no back button)
- `router.push()` — use for forward navigation within a flow
- `router.back()` — use in ScreenHeader back button
- After farmer setup step-3 → `router.replace('/(farmer)/home')`
- After farmer login → `router.replace('/(farmer)/home')`
- After logout → `router.replace('/')`

---

## 9. AuthContext — Shared State

**File:** `src/context/AuthContext.tsx`

### What it stores
```typescript
type User = {
  id: number;
  name: string;
  phone: string;
  email?: string;
  role: 'farmer' | 'buyer';
  farmName?: string;
  farmLoc?: string;
  produceFocus?: string[];
};

type Order = {
  id: string; item: string; emoji: string; farm: string;
  qty: number; unit: string; total: number;
  status: string; date: string; pref: string;
};

// Context provides:
user: User | null
token: string | null
orders: Order[]
isLoading: boolean
login(user, token): Promise<void>    // saves to AsyncStorage
logout(): Promise<void>              // clears AsyncStorage
addOrder(order): void                // saves to AsyncStorage
updateUser(updates): void            // saves to AsyncStorage
```

### How it works
- On app start, loads saved `token`, `user`, `orders` from AsyncStorage
- `isLoading` is true until AsyncStorage check completes
- `_layout.tsx` watches `isLoading` — shows spinner, then auto-routes
- Both `feed.tsx` and `my-orders.tsx` read from the same `orders` array
- Logout clears everything from memory AND AsyncStorage

### Important: currently using mock auth
Both `AuthSheet` and `FarmerAuthSheet` simulate API calls with:
```typescript
await new Promise(r => setTimeout(r, 800)); // fake delay
// then calls login() with mock user data
```
**These need to be replaced with real Strapi API calls.**

---

## 10. Design System & WCAG Rules

### Color Palette
```
Green (brand):    #166534 (dark), #15803D (mid), #16A34A (soft)
Green pale:       #DCFCE7, #F0FDF4
Amber (accent):   #B45309 (dark), #D97706 (bright), #FBBF24 (light)
Amber pale:       #FEF3C7, #FFFBEB
Danger:           #DC2626, #FEF2F2, #FECACA
Info:             #0369A1, #E0F2FE
Success:          #15803D, #DCFCE7
Gray (ink):       #111827 (darkest), #374151, #6B7280, #9CA3AF
Border:           #F3F4F6 (light), #E5E7EB (mid), #D1D5DB (dark)
Background:       #F3F4F6 (screen bg), #FFFFFF (cards)
```

### Typography
- Display/serif headings: `fontFamily: 'serif'` (Lora via web, system serif on native)
- UI font: System default (Sora loaded but not explicitly set in RN)
- Body text minimum: 15px
- Labels minimum: 14px
- Section labels: 12px uppercase tracking-widest

### WCAG Touch Targets (middle-aged/farmer users)
| Element | Minimum size |
|---------|-------------|
| Buttons (primary) | Height 56px |
| Buttons (small/xs) | Height 44px |
| Tab bar items | Height 80px, icons 26px |
| Input fields | Height 56px, font 16px |
| Back buttons | 44×44px minimum |
| Avatar buttons | 44×44px |

### Money Formatting (`fmtMoney` function)
```typescript
function fmtMoney(n: number) {
  if (n >= 1000000) return '₱' + (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000)    return '₱' + (n / 1000).toFixed(1) + 'K';
  return '₱' + n.toLocaleString();
}
```
Always use this — never render raw ₱ amounts in stat cards.

### Status Colors
```typescript
pending:   bg #FEF3C7, text #92400E, dot #D97706
confirmed: bg #E0F2FE, text #075985, dot #0369A1
ready:     bg #DCFCE7, text #166534, dot #16A34A
completed: bg #DCFCE7, text #065F46, dot #15803D
```

---

## 11. Key UX Decisions Made

### Navigation
- **Farmer: 4 tabs** — Home · Orders · Reports · Listings
- **Buyer: 2 tabs** — Browse · My Orders
- **Profile is NOT a tab** — it's a bottom sheet modal triggered by a circular avatar button in the top bar (Google Maps pattern). This avoids wasting a tab on something rarely visited.
- Profile modal slides up from bottom, tap backdrop to dismiss.

### Farmer Profile Modal contains:
- Farm identity header (initials avatar, name, farm, location, Farmer chip)
- Farm details list (location, mobile, produce focus, member since)
- Edit farm profile button → navigates to setup step-1
- Sign out button

### Buyer Profile Modal contains:
- Buyer identity header (initials avatar, name, phone, Buyer chip)
- Warning if contact not set
- Contact details list
- Edit contact info button
- Sign out button

### Farmer Setup Flow
- Only runs ONCE on first account creation
- Returning farmers use FarmerAuthSheet (login only)
- Skip buttons were REMOVED — all 3 steps are required
- Step 3 (categories) has no minimum selection but step 1 and 2 have required fields

### Buyer Auth Flow
- Buyers browse WITHOUT login — no forced registration wall
- Auth triggers at the moment of intent: when tapping "Place order"
- After login/register in AuthSheet → order is placed immediately
- My Orders tab shows login prompt if not authenticated
- After placing first order → buyer is logged in → My Orders shows orders immediately without needing to log in again

### Farmer Auth Flow
- Role select shows two options: new farmer → setup, returning → login sheet
- After logout → returns to role select (not setup)

### Listings Screen
- When empty: single CTA button only ("Add first listing")
- When has listings: "Add new listing" button appears INSIDE the scroll area above cards
- No duplicate buttons (old prototype had both in topbar AND in empty state)
- Edit/Delete buttons are plain `TouchableOpacity` with `flex:1` — NOT using `.btn` class which would set `width:100%` and break the side-by-side layout

### Delete Confirmation
- Uses `ConfirmModal` component (centered modal with icon, title, message, two buttons)
- NOT `Alert.alert` — consistent with app design
- `destructive={true}` → red confirm button + 🗑️ icon

### Delivery Address Validation
- NOT an `Alert.alert` popup
- Inline error shown in `FormInput` `error` prop
- Consistent with all other form validation in the app

### Detail Screen Back Button
- Product detail in buyer feed: custom back button row (NOT ScreenHeader with backLabel)
- This avoids the overlap issue where back button overlapped centered title

### Money Display
- Never raw numbers in stat cards
- Always `fmtMoney()` for amounts ≥ ₱1,000
- Earnings uses full-width banner card (not squeezed into 1/3 stat card)

### Reports Screen
- GMV hero banner (dark green, large number)
- 4-card 2×2 grid: Total orders, Active listings, Stock remaining, Total buyers
- "Farms" metric was removed — not relevant to a single farmer
- Order breakdown with progress bars (not just numbers)
- Buyer leaderboard sorted by total spent (🥇 on top)

---

## 12. Current Mock Data

All screens currently use local mock data. This will all be replaced with real Strapi API calls.

### Mock Listings (in `feed.tsx` and `listings.tsx`)
6 listings: Kangkong, Kamatis, Talong, Sitaw, Pechay, Ampalaya

### Mock Orders (in `orders.tsx`)
5 orders across MC-001 to MC-005, various statuses

### Mock Buyers (in `reports.tsx`)
5 buyers: Maria Cruz, Pedro Reyes, Juan dela Cruz, Ana Santos, Liza Gomez

### Mock Auth (in `AuthSheet.tsx` and `FarmerAuthSheet.tsx`)
```typescript
// Simulated with:
await new Promise(r => setTimeout(r, 800));
// Returns mock user object + mock JWT token string
```

---

## 13. What Still Needs to Be Done

### Priority 1 — Strapi API Integration
These are the core tasks remaining before the app is functional:

1. **Auth API** — register and login for both farmer and buyer
2. **Listings API** — fetch all listings (buyer), fetch own listings (farmer), create, update, delete
3. **Orders API** — create order (buyer), fetch own orders (farmer + buyer), update status (farmer)
4. **Image Upload** — wire Cloudinary upload in listing create/edit form
5. **Role enforcement** — verify Strapi permissions block cross-role actions at API level

### Priority 2 — Missing Features from BRD
- Search by product name (bonus feature) — search bar UI exists, filtering logic not wired to API
- Google Maps pin (bonus feature) — map zone UI placeholder exists, API not wired
- Out-of-stock items — need to hide or mark listings with `quantity = 0`

### Priority 3 — Polish
- Real user data in profile modals (currently shows hardcoded names)
- Farmer home stats pulled from real API data (not hardcoded 2 listings, ₱258)
- Token expiry handling — auto-logout on 401 response (Axios interceptor)
- Error states for failed API calls
- Loading indicators while fetching data

---

## 14. Strapi Integration Plan

### Step 1 — Create `src/api/` files

**`src/api/auth.ts`**
```typescript
import axios from 'axios';
import { API_URL } from '../constants/api';

export const registerBuyer = (name: string, phone: string, password: string) =>
  axios.post(`${API_URL}/auth/local/register`, {
    username: phone,
    email: `${phone}@magsasaka.app`,
    password,
    name,
    role: 'buyer',
  });

export const registerFarmer = (data: {
  name: string; phone: string; password: string;
  farmName: string; farmLoc: string; cats: string[];
}) =>
  axios.post(`${API_URL}/auth/local/register`, {
    username: data.phone,
    email: `${data.phone}@magsasaka.app`,
    password: data.password,
    name: data.name,
    farmName: data.farmName,
    farmLoc: data.farmLoc,
    role: 'farmer',
  });

export const loginUser = (phone: string, password: string) =>
  axios.post(`${API_URL}/auth/local`, {
    identifier: phone,
    password,
  });
```

**`src/api/listings.ts`**
```typescript
import axios from 'axios';
import { API_URL } from '../constants/api';

export const fetchAllListings = (token?: string) =>
  axios.get(`${API_URL}/listings?populate=*`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

export const fetchMyListings = (token: string) =>
  axios.get(`${API_URL}/listings?filters[farmer][id][$eq]=me&populate=*`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const createListing = (data: object, token: string) =>
  axios.post(`${API_URL}/listings`, { data }, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const updateListing = (id: number, data: object, token: string) =>
  axios.put(`${API_URL}/listings/${id}`, { data }, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const deleteListing = (id: number, token: string) =>
  axios.delete(`${API_URL}/listings/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
```

**`src/api/orders.ts`**
```typescript
import axios from 'axios';
import { API_URL } from '../constants/api';

export const createOrder = (data: object, token: string) =>
  axios.post(`${API_URL}/orders`, { data }, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const fetchMyOrdersAsBuyer = (token: string) =>
  axios.get(`${API_URL}/orders?filters[buyer][id][$eq]=me&populate=*&sort=createdAt:desc`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const fetchMyOrdersAsFarmer = (token: string) =>
  axios.get(`${API_URL}/orders?filters[listing][farmer][id][$eq]=me&populate=*&sort=createdAt:desc`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const updateOrderStatus = (id: string, status: string, token: string) =>
  axios.put(`${API_URL}/orders/${id}`, { data: { status } }, {
    headers: { Authorization: `Bearer ${token}` },
  });
```

### Step 2 — Wire AuthSheet to real API

Replace the mock in `AuthSheet.tsx`:
```typescript
// Replace the mock block with:
const response = await (mode === 'register'
  ? registerBuyer(name, phone, password)
  : loginUser(phone, password)
);
const { jwt, user } = response.data;
await login({
  id: user.id,
  name: user.name || name,
  phone: user.phone || phone,
  role: 'buyer',
}, jwt);
```

### Step 3 — Wire FarmerAuthSheet to real API

Replace the mock:
```typescript
const response = await loginUser(phone, password);
const { jwt, user } = response.data;
await login({
  id: user.id,
  name: user.name,
  phone: user.phone,
  role: 'farmer',
  farmName: user.farmName,
  farmLoc: user.farmLoc,
}, jwt);
```

### Step 4 — Wire farmer setup to register API

In `step-3.tsx` `handleFinish`, call `registerFarmer()` with all params collected across steps 1–3.

### Step 5 — Replace mock listings with API calls

In `feed.tsx`:
```typescript
const [listings, setListings] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  fetchAllListings(token || undefined)
    .then(res => setListings(res.data.data))
    .catch(console.error)
    .finally(() => setLoading(false));
}, []);
```

### Step 6 — Add Axios interceptor for token expiry

In `src/api/index.ts`:
```typescript
import axios from 'axios';
axios.interceptors.response.use(
  res => res,
  async err => {
    if (err.response?.status === 401) {
      // Clear auth and redirect to role-select
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');
      router.replace('/role-select');
    }
    return Promise.reject(err);
  }
);
```

---

## 15. How to Continue in a New Claude Chat

### Step-by-step instructions

**Step 1 — Open a new Claude conversation**

**Step 2 — Paste this opening message:**

```
I'm continuing development of Magsasaka Connect — a Filipino 
farm-to-buyer marketplace app. I have a complete project brief 
that explains everything built so far. Please read it carefully 
before helping me continue.

The app uses:
- React Native with Expo Router (frontend)
- Strapi TypeScript backend (mcbackend/)
- NativeWind for styling
- AuthContext for shared JWT + orders state
- All UI is complete — we are now doing Strapi API integration

Here is the full project brief:
[PASTE THE ENTIRE CONTENTS OF THIS FILE]

Current task I need help with: [DESCRIBE WHAT YOU NEED]
```

**Step 3 — Also paste the specific file you need help with**

For example if wiring AuthSheet to Strapi:
```
Here is my current AuthSheet.tsx — please replace the mock 
auth with real Strapi API calls:

[PASTE FILE CONTENTS]
```

**Step 4 — Be specific about the task**

Examples of good task descriptions:
- "Wire AuthSheet.tsx to the Strapi /auth/local/register and /auth/local endpoints"
- "Replace mock listings in feed.tsx with real Strapi API call using fetchAllListings"
- "Help me set up the Axios interceptor for token expiry"
- "The farmer setup step-3 needs to call registerFarmer API — show me how"

### What NOT to do in a new chat
- Don't say "continue where we left off" — Claude has no memory
- Don't ask Claude to guess your file structure — paste the relevant files
- Don't ask multiple things at once — one task per message is clearer

### Tips for working efficiently
- Keep this PROJECT_BRIEF.md updated as you finish tasks
- When a task is done, add it to the "Already Done" list
- When you start a new chat, update the "Current task" in Step 2
- If you get a bug, paste the full error message AND the full file — not just a snippet

---

## Already Completed Checklist

### Backend
- [x] Strapi installed and running
- [x] Cloudinary plugin installed and configured
- [x] Listing content type created with all fields
- [x] Order content type created with all fields
- [x] Farmer and Buyer roles created in Settings
- [x] Permissions set per role

### Frontend
- [x] Expo project created with Expo Router
- [x] NativeWind configured
- [x] React Navigation installed
- [x] AsyncStorage installed
- [x] Axios installed
- [x] expo-image-picker installed
- [x] react-hook-form installed
- [x] cloudinary-react-native installed
- [x] All folder structure created (src/api, src/components, src/constants, src/context)
- [x] AuthContext built with login/logout/addOrder/updateUser
- [x] All 9 reusable components built
- [x] Splash screen with Learn More carousel
- [x] Role select screen with farmer login option
- [x] Farmer setup 3 steps
- [x] Farmer 4-tab navigator
- [x] Farmer Home screen
- [x] Farmer Orders screen
- [x] Farmer Reports screen
- [x] Farmer Listings screen with CRUD modal
- [x] Buyer 2-tab navigator
- [x] Buyer Feed/Browse screen
- [x] Buyer My Orders screen
- [x] AuthSheet (buyer register/login)
- [x] FarmerAuthSheet (farmer login)
- [x] ConfirmModal (delete confirmation)
- [x] WCAG accessibility applied throughout

### Still To Do
- [ ] Wire AuthSheet to real Strapi auth API
- [ ] Wire FarmerAuthSheet to real Strapi auth API
- [ ] Wire farmer setup step-3 to registerFarmer API
- [ ] Wire feed.tsx listings to Strapi API
- [ ] Wire listings.tsx (farmer) to Strapi API
- [ ] Wire orders.tsx (farmer) to Strapi API
- [ ] Wire my-orders.tsx (buyer) to Strapi API
- [ ] Wire place order to createOrder API
- [ ] Wire image upload to Cloudinary in listing form
- [ ] Axios interceptor for token expiry (401 handling)
- [ ] Real user data in profile modals
- [ ] Real stats in farmer home (not hardcoded)
- [ ] Out-of-stock item handling
- [ ] Search by name (bonus)
- [ ] Google Maps pin (bonus)

---

*This document was generated from a full development session. Keep it updated as you complete tasks.*
