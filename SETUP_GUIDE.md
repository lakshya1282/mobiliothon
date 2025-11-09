# Parking Booking App - Setup & Getting Started Guide

## ✅ What's Been Completed (Phase 1)

### Frontend - React Native with Expo
- ✅ Project initialized with Expo
- ✅ Navigation structure set up (Login → User/Provider/Staff Screens)
- ✅ Login screen with role selection
- ✅ **User Home Screen** with:
  - Google Maps integration with parking markers
  - Filter buttons overlay (Restro, Hotels, Shopping, Hospitals, Theatres, Gym)
  - Scrollable parking listings showing:
    - Parking name with rating and distance
    - Price per hour
    - Total slots and available slots
    - Occupied slots count
    - "VIEW AND BOOK" button

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd C:\Users\laksh\OneDrive\Desktop\iskimaakichut\parkingapp
npm install
```

### 2. Get Google Maps API Key
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Maps SDK for Android and iOS
4. Create API key with restrictions
5. Add to `app.json`:
   ```json
   "android": {
     "config": {
       "googleMapsApiKey": "YOUR_API_KEY_HERE"
     }
   },
   "plugins": [
     [
       "react-native-maps",
       {
         "mapsApiKey": "YOUR_API_KEY_HERE"
       }
     ]
   ]
   ```

### 3. Start Development Server
```bash
npx expo start
```

### 4. Run on Device/Emulator
- **Android Emulator:** Press `a` in terminal
- **iOS Simulator:** Press `i` (macOS only)
- **Physical Device:** Install Expo Go app and scan QR code
- **Web Browser:** Press `w`

## 📱 Current Screen Details

### Login Screen
- Three role buttons: User, Provider, Staff
- Email and password inputs
- Sign Up / Login toggle

### User Home Screen (Currently Implemented)
The main screen displays:
1. **Top Section (35% height):**
   - Google Map with parking location markers
   - Filter buttons as an overlay:
     - Restro, Hotels, Shopping, Hospitals, Theatres, Gym
   - Click filters to show only that category

2. **Bottom Section (65% height):**
   - "Available Parking Spaces" title
   - Scrollable list of parking cards with:
     - Name, rating, distance, price/hour
     - Slot information (Total, Available, Occupied)
     - Blue "VIEW AND BOOK" button

### Provider & Staff Screens
- Placeholder screens (ready for implementation)

## 🗂️ File Structure

```
parkingapp/
├── App.js                          # Main app with navigation
├── app.json                        # Expo config (add API key here)
├── package.json
├── src/
│   ├── screens/
│   │   ├── LoginScreen.js         # Role-based login
│   │   ├── User/
│   │   │   └── UserHomeScreen.js  # ✅ Maps + Filters + Listings
│   │   ├── Provider/
│   │   │   └── ProviderHomeScreen.js
│   │   └── Staff/
│   │       └── StaffHomeScreen.js
│   ├── components/                # Reusable components
│   ├── navigation/                # Navigation configs
│   ├── api/                       # API calls
│   └── context/                   # Global state (Redux/Context)
└── SETUP_GUIDE.md (this file)
```

## 🔧 Mock Data

Current mock data includes 5 parking spaces with these categories:
- `shopping` - Downtown Plaza, Mall Parking
- `hospitals` - Hospital Parking
- `restro` - Restaurant Zone
- `gym` - Gym Parking

Filtering works with these categories: `shopping`, `hotels`, `hospitals`, `restro`, `theatres`, `gym`

## 📋 Next Steps (What's Coming Next)

### Phase 2: Backend Setup
1. Create Express.js server
2. Set up MongoDB database
3. Implement authentication API
4. Create parking space API endpoints

### Phase 3: Provider Features
1. Add parking space creation form
2. List provider's parking spaces
3. View bookings for each space
4. Update space availability

### Phase 4: Staff Features
1. Vehicle entry/exit management
2. Real-time parking availability update
3. Manual slot management

### Phase 5: Integration
1. Connect app to backend API
2. Remove mock data
3. Implement real authentication
4. Add payment system

## 🎨 Customization

### Change Colors
Colors are defined in each screen's `StyleSheet`. Main colors used:
- Primary: `#3498db` (Blue)
- Success: `#27ae60` (Green)
- Danger: `#e74c3c` (Red)
- Dark: `#2c3e50` (Dark Blue-Gray)

### Add New Filter Categories
In `UserHomeScreen.js`, add to `FILTERS` array:
```javascript
const FILTERS = [
  // ... existing filters
  { name: 'New Category', icon: 'icon-name', category: 'category_key' },
];
```

And add corresponding parking spaces in `MOCK_PARKING_SPACES` with `category: 'category_key'`

## ⚠️ Important Notes

1. **Google Maps:**
   - For production, ensure API key has proper restrictions
   - Android and iOS keys may be different

2. **Permissions:**
   - App may request location permission on first run
   - Ensure permissions are configured in `app.json`

3. **Platform Issues:**
   - Maps may not display in Expo web (use native or physical device)
   - iOS development requires macOS with Xcode

4. **Performance:**
   - Mock data will be replaced with API calls in Phase 2
   - Map will auto-filter based on selected category

## 🐛 Troubleshooting

### Maps Not Showing
- Check API key is valid and enabled for your device
- Restart Expo server: `Ctrl+C` then `npx expo start`

### Module Not Found Errors
```bash
npm install --force
npx expo start --clear
```

### Port Already in Use
```bash
# Windows PowerShell
Get-NetTCPConnection -LocalPort 19000 | Stop-Process -Force
```

## 📚 Useful Commands

```bash
# Start development server
npx expo start

# Clear cache and restart
npx expo start --clear

# Build APK for Android
npx eas build --platform android

# Build IPA for iOS
npx eas build --platform ios

# Install specific package
npm install package-name

# Update packages
npm update
```

## 📞 Support Resources

- Expo Docs: https://docs.expo.dev/
- React Native: https://reactnative.dev/
- react-native-maps: https://github.com/react-native-maps/react-native-maps
- Material Community Icons: https://materialdesignicons.com/

---

**Status:** 80% of Phase 1 Complete ✅
**Next:** Backend API setup for data persistence
