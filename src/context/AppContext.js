import React, { createContext, useContext, useMemo, useState } from 'react';
import { Alert } from 'react-native';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [vehicles, setVehicles] = useState([
    { id: 'v1', label: 'My Car - DL8CAF1234', plate: 'DL8CAF1234', type: 'car' },
    { id: 'v2', label: 'Scooter - MH12AB9876', plate: 'MH12AB9876', type: 'two_wheeler' },
  ]);

  const [paymentMethods, setPaymentMethods] = useState([
    { id: 'pm1', type: 'card', label: 'Visa ending 4242', last4: '4242' },
    { id: 'pm2', type: 'upi', label: 'lakshya@upi' },
  ]);

  const [bookingDraft, setBookingDraft] = useState({
    facility: null,
    start: null,
    end: null,
    vehicleId: null,
    paymentMethodId: null,
    estimated: { base: 0, tax: 0, total: 0 },
    predictedAvailability: null,
  });

  const addVehicle = (veh) => {
    const newVeh = { id: `v${Date.now()}`, ...veh, label: `${veh.type === 'car' ? 'Car' : 'Two-wheeler'} - ${veh.plate}` };
    setVehicles((prev) => [...prev, newVeh]);
    Alert.alert('Vehicle added');
    return newVeh.id;
  };

  const addPaymentMethod = (pm) => {
    const newPm = { id: `pm${Date.now()}`, ...pm };
    setPaymentMethods((prev) => [...prev, newPm]);
    Alert.alert('Payment method added');
    return newPm.id;
  };

  // -------- Provider State --------
  const [provider, setProvider] = useState({
    verification: { status: 'Pending', gst: '', name: '', address: '' },
    facilities: [
      {
        id: 'f1',
        name: 'City Center Parking',
        description: 'Covered multi-level parking near mall',
        latitude: 40.758,
        longitude: -73.9855,
        address: '123 Main St',
        totalSlots: 120,
        zones: [
          { id: 'z1', name: 'Basement', slotCount: 40, types: ['car'] },
          { id: 'z2', name: 'Ground', slotCount: 50, types: ['car', 'ev'] },
          { id: 'z3', name: 'Roof', slotCount: 30, types: ['bike'] },
        ],
        openingHours: '24x7',
        pricing: { hourly: 20, daily: 200, weekendMultiplier: 1.2 },
        promos: [{ code: 'WELCOME10', discountPct: 10 }],
        status: 'active',
      },
    ],
    bookings: [
      { id: 'BKG123456', user: 'A. Kumar', facilityId: 'f1', start: new Date(), end: new Date(Date.now() + 2*3600*1000), zoneId: 'z2', amount: 80, status: 'active' },
    ],
    staff: [
      { id: 's1', name: 'Rahul', role: 'Manager' },
      { id: 's2', name: 'Priya', role: 'Attendant' },
    ],
    payouts: { bank: { accountName: '', accountNo: '', ifsc: '' }, balance: 12450, lastPayout: 5200 },
    transactions: [ { id: 'tx1', amount: 200, date: new Date(), type: 'booking' } ],
    disputes: [ ],
    settings: { refundPolicy: 'Free before start', notifications: { email: true, sms: false }, security: { twoFA: false } },
  });

  // Provider helpers
  const addFacility = (facility) => {
    const f = { id: `f${Date.now()}`, status: 'active', zones: [], pricing: { hourly: 20, daily: 200, weekendMultiplier: 1.2 }, promos: [], ...facility };
    setProvider((p) => ({ ...p, facilities: [...p.facilities, f] }));
    return f.id;
  };
  const updateFacility = (id, patch) => {
    setProvider((p) => ({ ...p, facilities: p.facilities.map((f) => (f.id === id ? { ...f, ...patch } : f)) }));
  };
  const deleteFacility = (id) => {
    setProvider((p) => ({ ...p, facilities: p.facilities.filter((f) => f.id !== id) }));
  };
  const addZone = (facilityId, zone) => {
    setProvider((p) => ({
      ...p,
      facilities: p.facilities.map((f) => (f.id === facilityId ? { ...f, zones: [...f.zones, { id: `z${Date.now()}`, ...zone }] } : f)),
    }));
  };
  const setPricing = (facilityId, pricing) => updateFacility(facilityId, { pricing });
  const addPromo = (facilityId, promo) => {
    setProvider((p) => ({
      ...p,
      facilities: p.facilities.map((f) => (f.id === facilityId ? { ...f, promos: [...(f.promos||[]), promo] } : f)),
    }));
  };
  const addStaff = (staff) => setProvider((p) => ({ ...p, staff: [...p.staff, { id: `s${Date.now()}`, ...staff }] }));
  const removeStaff = (id) => setProvider((p) => ({ ...p, staff: p.staff.filter((s) => s.id !== id) }));

  // User session & location
  const [session, setSession] = useState({ token: null, user: null });
  const [userLocation, setUserLocation] = useState(null); // { lat, lng }

  const value = useMemo(
    () => ({
      // auth/session
      session,
      setSession,
      userLocation,
      setUserLocation,
      // user side
      vehicles,
      paymentMethods,
      bookingDraft,
      setBookingDraft,
      addVehicle,
      addPaymentMethod,
      // provider side
      provider,
      setProvider,
      addFacility,
      updateFacility,
      deleteFacility,
      addZone,
      setPricing,
      addPromo,
      addStaff,
      removeStaff,
    }),
    [session, userLocation, vehicles, paymentMethods, bookingDraft, provider]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
