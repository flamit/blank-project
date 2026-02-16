# RealEstate — React Native (Expo) App

A simple real estate app scaffold built with Expo + React Native. It includes:
- Property listing with cards
- Details screen with photos and specs
- Search and filter UI (client-side over mock data)
- Favorites with global context
- Bottom tabs (Home, Favorites) and a nested stack for details

Note: This scaffold uses local mock data to keep things simple. You can later connect it to your API or Firebase/Hasura/Supabase.

## Getting Started

1) Install dependencies
- npm install
- If you don't have Expo CLI: npm i -g eas-cli

2) Run the app (choose device/simulator)
- npm start

When Expo Dev Tools open, press:
- i for iOS simulator (macOS only)
- a for Android emulator
- Or scan the QR to run on a physical device

## Scripts

- npm start — Start Expo dev server
- npm run android — Build and run Android native app
- npm run ios — Build and run iOS native app
- npm run web — Start web preview

## Project Structure

- App.js — Navigation container (Tabs + Stack)
- src/
  - screens/
    - HomeScreen.js — List, search and filter UI
    - DetailsScreen.js — Property details
    - FavoritesScreen.js — Saved properties
  - components/ — Reusable UI components (Card, SearchBar, FilterSheet, etc.)
  - data/
    - properties.js — Mock property dataset
  - context/
    - FavoritesContext.js — Global favorites state
  - theme/
    - colors.js — Centralized theme colors

## Features

- Browse properties with an attractive card layout
- Search by title, city, or type
- Filter by price and beds (client-side)
- Save/un-save favorites and view them in a dedicated tab
- Clean theming and consistent styles

## Customization

- Update theme colors in src/theme/colors.js
- Edit mock data in src/data/properties.js
- Add new filters in HomeScreen.js and property card component
- Wire up your API by replacing the mock fetch in HomeScreen with your data source

## Building with EAS

This repo includes a minimal eas.json. To build:

1) Login
- eas login

2) Configure project (first time)
- eas build:configure

3) Trigger a preview build for internal testing
- eas build -p ios --profile preview
- eas build -p android --profile preview

4) Production builds
- eas build -p ios --profile production
- eas build -p android --profile production

5) Submit to stores
- eas submit -p ios --latest
- eas submit -p android --latest

For more details, see: https://docs.expo.dev/eas/

## TradingView Webhook Backend & Trade Log

This repo now includes a minimal Node/Express backend to receive TradingView strategy webhooks and a Trade Log tab inside the app.

### Backend

- Location: `server/`
- Install dependencies:

  ```bash
  cd server
  npm install
  npm start
  ```

- Endpoints:
  - `POST /webhooks/tradingview` — endpoint for TradingView webhook alerts.
  - `GET /api/trades` — returns an array of recorded trades.

Trades are stored in a local JSON file (`server/trades.json`) for simplicity. For production, switch this to a proper database.

If you want to protect your webhook, set the `TRADINGVIEW_WEBHOOK_TOKEN` environment variable when starting the server and send the same value in the `X-TRADINGVIEW-TOKEN` header from TradingView.

### Frontend Trade Log tab

- New screen: `src/screens/TradeLogScreen.js`
- New bottom tab: **Trades**

The screen calls `GET http://localhost:4000/api/trades` by default. Update the `API_BASE_URL` constant at the top of `TradeLogScreen.js` to match your backend host (for example, your machine's LAN IP when testing on a device).

### TradingView configuration

In your TradingView alert:

- Set the webhook URL to your backend, for example:
  - `https://your-domain.com/webhooks/tradingview` (production)
  - or `http://<your-ip>:4000/webhooks/tradingview` (local dev)
- Use a JSON body similar to:

  ```json
  {
    "symbol": "{{ticker}}",
    "side": "{{strategy.order.action}}",
    "price": "{{close}}",
    "qty": "{{strategy.order.contracts}}",
    "strategy": "{{strategy.order.comment}}"
  }
  ```

The backend will record each alert as a trade, and the Trade Log tab in the mobile app will display them.

## Notes

- Icons and splash are the Expo defaults. You can add your own images under /assets and reference them in app.json.
- If you prefer TypeScript, we can convert the project and add type definitions.
- If you want backend integration (listings, authentication, messaging), I can scaffold that too.