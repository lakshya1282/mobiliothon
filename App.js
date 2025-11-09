import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import LoginScreen from './src/screens/LoginScreen';
import UserHomeScreen from './src/screens/User/UserHomeScreen';
import ProviderHomeScreen from './src/screens/Provider/ProviderHomeScreen';
import StaffHomeScreen from './src/screens/Staff/StaffHomeScreen';
import BookingDetailsScreen from './src/screens/User/BookingDetailsScreen';
import PaymentMethodScreen from './src/screens/User/PaymentMethodScreen';
import ReviewBookingScreen from './src/screens/User/ReviewBookingScreen';
import BookingSuccessScreen from './src/screens/User/BookingSuccessScreen';
import FacilitiesListScreen from './src/screens/Provider/FacilitiesListScreen';
import FacilityFormScreen from './src/screens/Provider/FacilityFormScreen';
import ZonesSlotsScreen from './src/screens/Provider/ZonesSlotsScreen';
import AvailabilityOverridesScreen from './src/screens/Provider/AvailabilityOverridesScreen';
import PricingPromotionsScreen from './src/screens/Provider/PricingPromotionsScreen';
import ProviderBookingsScreen from './src/screens/Provider/ProviderBookingsScreen';
import LiveOperationsScreen from './src/screens/Provider/LiveOperationsScreen';
import StaffManagementScreen from './src/screens/Provider/StaffManagementScreen';
import PayoutsFinanceScreen from './src/screens/Provider/PayoutsFinanceScreen';
import ReportsAnalyticsScreen from './src/screens/Provider/ReportsAnalyticsScreen';
import SupportDisputesScreen from './src/screens/Provider/SupportDisputesScreen';
import ProviderSettingsScreen from './src/screens/Provider/ProviderSettingsScreen';
import ProviderOnboardingScreen from './src/screens/Provider/ProviderOnboardingScreen';
import { AppProvider } from './src/context/AppContext';

const Stack = createNativeStackNavigator();

// User Navigation Stack
function UserStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
      }}
    >
      <Stack.Screen name="UserHome" component={UserHomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="BookingDetails" component={BookingDetailsScreen} options={{ title: 'BOOK YOUR SLOT' }} />
      <Stack.Screen name="PaymentMethod" component={PaymentMethodScreen} options={{ title: 'Payment Method' }} />
      <Stack.Screen name="ReviewBooking" component={ReviewBookingScreen} options={{ title: 'Review & Confirm' }} />
      <Stack.Screen name="BookingSuccess" component={BookingSuccessScreen} options={{ title: 'Booking Successful' }} />
    </Stack.Navigator>
  );
}

// Provider Navigation Stack
function ProviderStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
      }}
    >
      <Stack.Screen name="ProviderHome" component={ProviderHomeScreen} options={{ title: 'Dashboard' }} />
      <Stack.Screen name="ProviderOnboarding" component={ProviderOnboardingScreen} options={{ title: 'Onboarding' }} />
      <Stack.Screen name="FacilitiesList" component={FacilitiesListScreen} options={{ title: 'Facilities' }} />
      <Stack.Screen name="FacilityForm" component={FacilityFormScreen} options={{ title: 'Add / Edit Facility' }} />
      <Stack.Screen name="ZonesSlots" component={ZonesSlotsScreen} options={{ title: 'Zones & Slots' }} />
      <Stack.Screen name="AvailabilityOverrides" component={AvailabilityOverridesScreen} options={{ title: 'Availability & Overrides' }} />
      <Stack.Screen name="PricingPromotions" component={PricingPromotionsScreen} options={{ title: 'Pricing & Promotions' }} />
      <Stack.Screen name="ProviderBookings" component={ProviderBookingsScreen} options={{ title: 'Bookings' }} />
      <Stack.Screen name="LiveOperations" component={LiveOperationsScreen} options={{ title: 'Live Operations' }} />
      <Stack.Screen name="StaffManagement" component={StaffManagementScreen} options={{ title: 'Staff Management' }} />
      <Stack.Screen name="PayoutsFinance" component={PayoutsFinanceScreen} options={{ title: 'Payouts & Finance' }} />
      <Stack.Screen name="ReportsAnalytics" component={ReportsAnalyticsScreen} options={{ title: 'Reports & Analytics' }} />
      <Stack.Screen name="SupportDisputes" component={SupportDisputesScreen} options={{ title: 'Support & Disputes' }} />
      <Stack.Screen name="ProviderSettings" component={ProviderSettingsScreen} options={{ title: 'Settings' }} />
    </Stack.Navigator>
  );
}

// Staff Navigation Stack
function StaffStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="StaffHome" component={StaffHomeScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  const [userRole, setUserRole] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return (
      <AppProvider>
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{
              headerShown: false,
            }}
          >
            <Stack.Screen 
              name="Login" 
              component={(props) => (
                <LoginScreen 
                  {...props} 
                  setIsLoggedIn={setIsLoggedIn}
                  setUserRole={setUserRole}
                />
              )}
              options={{
                animationEnabled: false,
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </AppProvider>
    );
  }

  return (
    <AppProvider>
      <NavigationContainer>
        {userRole === 'user' && <UserStack />}
        {userRole === 'provider' && <ProviderStack />}
        {userRole === 'staff' && <StaffStack />}
      </NavigationContainer>
    </AppProvider>
  );
}
