# Holiday Explorer — React Native (Expo) App

A simple holiday app built with Expo + React Native. It fetches public holidays from the Nager.Date API and lets you:
- Browse holidays for a selected country and year
- Search by holiday name (supports local name)
- View details (date, country, types, global/fixed flags, counties, launch year)
- Save favorites with global context
- Bottom tabs (Holidays, Favorites) and a nested stack for details

Data Source: https://date.nager.at/Api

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
    - HomeScreen.js — Holidays list, search, and country/year filters
    - DetailsScreen.js — Holiday details
    - FavoritesScreen.js — Saved holidays
  - components/
    - HolidayCard.js — Holiday list item card
    - SearchBar.js — Reusable search input
  - context/
    - FavoritesContext.js — Global favorites state (IDs + item map)
  - theme/
    - colors.js — Centralized theme colors

## Features

- Fetches holidays for the selected country/year from Nager.Date
- Simple country cycle (US, GB, CA, AU, DE) via chip; year cycle between current, next, previous
- Client-side search across name, localName, and types
- Toggle favorites from list or detail
- Clean theming and consistent styles

## Customization

- Update theme colors in src/theme/colors.js
- Adjust countries list in HomeScreen.js (COUNTRIES constant)
- Add more filters (month, type) in HomeScreen.js
- Persist favorites across sessions by wiring AsyncStorage in FavoritesContext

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

## Notes

- Icons and splash are the Expo defaults. You can add your own images under /assets and reference them in app.json.
- If you prefer TypeScript, I can convert the project and add type definitions.
- If you want persistent favorites or offline caching, I can add AsyncStorage and caching strategies.