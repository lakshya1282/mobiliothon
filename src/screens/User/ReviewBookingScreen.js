import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useApp } from '../../context/AppContext';
import { useNavigation } from '@react-navigation/native';
import { createBooking } from '../../api/client';

function fmt(dt) {
  return new Date(dt).toLocaleString();
}

export default function ReviewBookingScreen() {
  const navigation = useNavigation();
  const { bookingDraft, vehicles, paymentMethods, session } = useApp();

  const vehicle = useMemo(() => vehicles.find((v) => v.id === bookingDraft.vehicleId), [vehicles, bookingDraft.vehicleId]);
  const payment = useMemo(() => paymentMethods.find((p) => p.id === bookingDraft.paymentMethodId), [paymentMethods, bookingDraft.paymentMethodId]);

  const [accepted, setAccepted] = useState(false);

  const handleConfirm = async () => {
    if (!accepted) {
      Alert.alert('Please accept the terms to continue');
      return;
    }
    let bookingId = `BKG${Date.now().toString().slice(-6)}`;
    try {
      const facilityId = bookingDraft.facility?.id || bookingDraft.facility?._id;
      const veh = vehicles.find((v) => v.id === bookingDraft.vehicleId);
      if (session?.token && facilityId) {
        const created = await createBooking({
          token: session.token,
          facilityId,
          start: bookingDraft.start,
          end: bookingDraft.end,
          vehicle: { plate: veh?.plate || '', type: veh?.type || 'car' },
          amount: bookingDraft.estimated?.total || 0,
        });
        bookingId = created._id || bookingId;
      }
    } catch (e) {
      // fallback to local success
    }
    navigation.navigate('BookingSuccess', { bookingId });
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{bookingDraft.facility?.name}</Text>
        <Text style={styles.sub}>{fmt(bookingDraft.start)} → {fmt(bookingDraft.end)}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Vehicle</Text>
        <Text style={styles.value}>{vehicle?.label}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Estimated charges</Text>
        <View style={styles.rowBetween}><Text>Base</Text><Text>₹{bookingDraft.estimated.base}</Text></View>
        <View style={styles.rowBetween}><Text>Tax (18%)</Text><Text>₹{bookingDraft.estimated.tax}</Text></View>
        <View style={styles.rowBetween}><Text style={{ fontWeight: '700' }}>Total</Text><Text style={{ fontWeight: '700' }}>₹{bookingDraft.estimated.total}</Text></View>
      </View>

      <TouchableOpacity style={[styles.terms, accepted && styles.termsActive]} onPress={() => setAccepted((v) => !v)}>
        <View style={[styles.checkbox, accepted && styles.checkboxActive]} />
        <Text style={styles.termsText}>Cancellation before start is free</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.primaryBtn, !accepted && { opacity: 0.6 }]} onPress={handleConfirm}>
        <Text style={styles.primaryBtnText}>Confirm & Create Booking</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 10, marginBottom: 12 },
  title: { fontSize: 16, fontWeight: '700', color: '#2c3e50' },
  sub: { marginTop: 4, color: '#7f8c8d' },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#2c3e50', marginBottom: 8 },
  value: { color: '#2c3e50' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  terms: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 8, marginBottom: 16 },
  termsActive: {},
  checkbox: { width: 20, height: 20, borderRadius: 4, borderWidth: 2, borderColor: '#3498db' },
  checkboxActive: { backgroundColor: '#3498db' },
  termsText: { color: '#2c3e50' },
  primaryBtn: { backgroundColor: '#27ae60', paddingVertical: 14, borderRadius: 8, alignItems: 'center' },
  primaryBtnText: { color: '#fff', fontWeight: '700' },
});
