# 🌾 KrishiSetu | Local Farmer Marketing Information System
> **Wholesale Fair Price Discovery Platform for Farmers & Buyers**
> *Zero Middlemen Commission • Direct Farm-to-Buyer Deals • Common Fruit & Veg Names • Automated Background Slideshow*

---

## 🎯 The Core Mission & Theme
The primary goal of this system is **getting the wholesale good price directly for farmers and buyers**:
- **For Farmers (किसान)**: Earn up to **+40% more profit** directly at farmgate with zero middlemen cuts, transparent weighing, and guaranteed direct bank transfer (DBT).
- **For Buyers (खरीदार / व्यापारी)**: Procure fresh harvest in bulk at true **wholesale mandi prices**, saving **35% to 40%** compared to traditional city retail distribution chains.

---

## 🌟 New Features Built

### 1. 🖼️ Automatic Realistic Background Photo Slideshow
- The background automatically cross-fades every **5.5 seconds** between 4 high-definition agricultural scenes:
  1. **Golden Wheat Harvest at Sunset** (Fields and combine harvester).
  2. **Indian Farmer in Field** proudly holding fresh crops.
  3. **Fresh Farm Vegetables & Produce Basket**.
  4. **Bountiful Local Wholesale Mandi Market**.
- Includes smooth **Ken Burns zoom effect** and **Three.js 3D floating pollen & leaf particles** for natural atmospheric depth.
- Dot indicators at the bottom-left allow manual jumping between background scenes.

### 2. 🥦 Common Fruits, Vegetables & Grains (Easy for Everyone)
All commodities use simple, everyday common names that anyone can instantly recognize:
- **Everyday Vegetables**:
  - `Potato` (₹22/kg wholesale vs ₹38/kg retail)
  - `Red Onion` (₹28/kg wholesale vs ₹50/kg retail)
  - `Fresh Tomato` (₹19/kg wholesale vs ₹35/kg retail)
  - `Green Chilli` (₹45/kg wholesale vs ₹80/kg retail)
  - `Cauliflower` (₹18/kg wholesale vs ₹36/kg retail)
  - `Green Peas` (₹42/kg wholesale vs ₹75/kg retail)
- **Everyday Fruits**:
  - `Apple` (₹75/kg wholesale vs ₹140/kg retail)
  - `Banana` (₹16/kg wholesale vs ₹35/kg retail)
  - `Mango` (₹65/kg wholesale vs ₹120/kg retail)
  - `Sweet Orange` (₹28/kg wholesale vs ₹55/kg retail)
- **Grains & Staples**:
  - `Wheat Grain` (₹2,275/Quintal wholesale MSP guaranteed)
  - `Basmati Rice (Paddy)` (₹3,450/Quintal)
  - `Mustard Seed` (₹5,650/Quintal)

---

## 📁 Project Structure

```
Local-Farmer_App/
├── frontend/             # Static web portals & background video assets
│   ├── login.html
│   ├── farmer.html
│   ├── buyer.html
│   ├── admin.html
│   ├── dashboard.html
│   └── videos/
├── backend/              # Node.js HTTP server & REST APIs
│   ├── server.js
│   └── package.json
├── GoogleAppsScript/     # Google Sheets Web App backend scripts
│   ├── Code.gs
│   ├── appsscript.json
│   └── README.md
└── package.json
```

---

## ⚡ Creative Node.js Backend REST APIs (`backend/server.js`)

The backend is built with native Node.js (fast, zero external dependencies required):

| Endpoint | Method | Description |
|---|---|---|
| `/api/wholesale/prices` | `GET` | Returns wholesale prices, retail comparisons, stock, and locations. Filter by `?category=Vegetables`, `Fruits`, or `Grains`. |
| `/api/wholesale/deals` | `GET` | Returns active wholesale crop batches and highest bidder status. |
| `/api/wholesale/calculate` | `POST` | Calculates farmer extra cash earnings and buyer wholesale savings for any quantity. |
| `/api/auth/login` | `POST` | Authenticates Farmer, Buyer, or Admin with role-specific dashboard metrics. |
| `/api/auth/send-otp` | `POST` | Sends a simulated 6-digit SMS OTP to mobile number. |
| `/api/auth/verify-otp` | `POST` | Verifies OTP code with telecom gateway. |
| `/api/support/request-call` | `POST` | Queues an instant callback from Toll-Free Kisan Call Center 1800-180-1551. |

---

## 🚀 Quick Start

1. **Start the Backend Server** (from `Local-Farmer_App` or `Local-Farmer_App/backend`):
   ```bash
   node backend/server.js
   ```
   *(Or run `cd backend` then `node server.js`)*

2. **Open the Login Portal**:
   - **http://localhost:3000** or **http://localhost:3000/login.html**

3. **Test 1-Click Role Logins**:
   - 👨‍🌾 **Farmer**: `9876543210` / `farmer123`
   - 🛒 **Buyer**: `9811223344` / `buyer2026`
   - 🛡️ **Admin**: `apmc.admin@nic.in` / `adminPass!2026`

---
**Built with ❤️ for Indian Farmers & Buyers 🇮🇳**
