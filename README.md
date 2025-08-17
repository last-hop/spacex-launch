# 🌌 Tripare – SpaceX Launch Explorer

A **maps-first SpaceX Launch Explorer** built with **Expo SDK 53, React Native, and TypeScript** for the **TripHire team**.  
Browse upcoming/past SpaceX launches, view details, explore launchpads on a live map, and get one-tap directions via your device's native Maps app.

---

## 📖 Overview

Tripare is a mobile app built for the **TripHire team** that consumes the **SpaceX public API** to provide a smooth, production-ready experience:

- Infinite list of launches with search, pull-to-refresh, and mission status
- Launch details enriched with launchpad information
- Map-first UX: See launchpads, your location, and distance
- One-tap directions to launchpads using native **Google Maps** (Android) or **Apple Maps** (iOS)

---

## 🛰️ Core User Story

> "As a space enthusiast, I browse SpaceX launches, open details, and view the launchpad on a map along with my current location and distance to it."

---

## ⚙️ Functional Requirements

### 1. SpaceX API Integration
- **Launches** → [v5/launches](https://api.spacexdata.com/v5/launches)  
- **Launchpads** → [v4/launchpads/:id](https://api.spacexdata.com/v4/launchpads/:id)  

### 2. Launch List Screen
- Infinite scroll / pagination (`FlatList`)
- Show **mission name, date, image, status**
- Client-side search by mission name
- Pull-to-refresh functionality
- Loading, empty, and error states

### 3. Details Screen
- Launchpad details (name, locality, region)
- Interactive map view with:
  - Launchpad location pin
  - User's current location (with permission)
  - Distance calculation between user & launchpad
- Quick action: open in **native Maps app**
- Handle denied permissions with clear fallback UX

---

## 🎨 Design Guidelines

- Clean, modern UI with **light theme**
- Consistent **typography** and **spacing**
- Crisp UX for empty/loading/error states
- Smooth list rendering with memoized rows

---

## 🛠️ Tech Stack

- **Expo SDK 53** (Managed workflow)  
- **React Native + TypeScript**  
- **React Navigation** (for navigation)  
- **React Native Maps** (for map rendering)  
- **Expo Location** (for location & permissions)  

---

## 📐 Non-Functional Requirements

- Strong TypeScript typings for API responses  
- ESLint + Prettier for linting/formatting  
- Error boundary with logging helper  
- Optimized re-renders (memoization, `useCallback`)  

---

## 📁 Project Structure

```
tripare-spacex/
├── /navigation     → Handles navigation stack/tabs
├── /screens        → Home, Details, Map views
├── /components     → UI components (LaunchCard, InfiniteList, etc.)
├── /utils          → API services, logging, helpers
├── App.tsx         → Root entry with navigation
└── package.json
```

---

## 📲 Setup & Run

### 1. Clone the Repository
```bash
git clone https://github.com/last-hop/spacex-launch.git
cd spacex-launch
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npx expo start
```

### 4. Run on Device/Simulator

- **📱 Expo Go App** → Scan QR code from your mobile device
- **🖥️ iOS Simulator / Android Emulator** → Use Expo CLI options in terminal

---

## 🚀 Features

### ✨ Launch List
- Browse all SpaceX launches with infinite scrolling
- Search launches by mission name
- Pull-to-refresh for latest data
- Mission status indicators (Success, Failure, Upcoming)
- Optimized performance with FlatList

### 🗺️ Interactive Maps
- View launchpad locations on interactive map
- Real-time user location with permissions handling
- Distance calculation to launchpads
- Native map integration (Google Maps/Apple Maps)

### 📱 Mobile-First Design
- Responsive design for all screen sizes
- Smooth animations and transitions
- Loading states and error handling
- Clean, modern UI components

---

## 🔧 Development

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio/Emulator (for Android development)

### Code Quality
- **TypeScript** for type safety
- **ESLint** for code linting
- **Prettier** for code formatting
- **Error boundaries** for graceful error handling

---

## 📊 API Endpoints

The app integrates with the following SpaceX API endpoints:

| Endpoint | Purpose | Documentation |
|----------|---------|---------------|
| `/v5/launches` | Fetch all launches | [SpaceX API Docs](https://docs.spacexdata.com/) |
| `/v4/launchpads/:id` | Fetch launchpad details | [SpaceX API Docs](https://docs.spacexdata.com/) |

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Author

Built with ❤️ for the **TripHire team**

---

## 🔗 Links

- [SpaceX API Documentation](https://docs.spacexdata.com/)
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Maps](https://github.com/react-native-maps/react-native-maps)

---

*Happy exploring the cosmos! 🚀*