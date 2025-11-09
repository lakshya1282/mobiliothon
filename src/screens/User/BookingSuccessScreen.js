import React, { useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Share, Linking } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { useApp } from '../../context/AppContext';
import { useNavigation } from '@react-navigation/native';

function fmt(dt) {
  return new Date(dt).toLocaleString();
}

function toGoogleCalendarUrl({ title, start, end, details, location }) {
  const fmtCal = (d) => {
    const pad = (n) => String(n).padStart(2, '0');
    const yyyy = d.getUTCFullYear();
    const mm = pad(d.getUTCMonth() + 1);
    const dd = pad(d.getUTCDate());
    const hh = pad(d.getUTCHours());
    const mi = pad(d.getUTCMinutes());
    const ss = pad(d.getUTCSeconds());
    return `${yyyy}${mm}${dd}T${hh}${mi}${ss}Z`;
  };
  const dates = `${fmtCal(start)}/${fmtCal(end)}`;
  const params = new URLSearchParams({ text: title, dates, details, location });
  return `https://calendar.google.com/calendar/u/0/r/eventedit?${params.toString()}`;
}

export default function BookingSuccessScreen({ route }) {
  const navigation = useNavigation();
  const { bookingDraft } = useApp();
  const bookingId = route.params?.bookingId || `BKG${Date.now().toString().slice(-6)}`;

  const qrPayload = useMemo(
    () =>
      JSON.stringify({
        bookingId,
        facility: bookingDraft.facility?.name,
        start: bookingDraft.start,
        end: bookingDraft.end,
        amount: bookingDraft.estimated?.total,
      }),
    [bookingId, bookingDraft]
  );

  const handleViewOnMap = () => {
    navigation.navigate('UserHome', { centerOn: { lat: bookingDraft.facility.latitude, lng: bookingDraft.facility.longitude } });
  };

  const handleShare = async () => {
    await Share.share({ title: 'Parking Booking QR', message: `Show this QR.
Booking: ${bookingId}
${qrPayload}` });
  };

  const handleDirections = () => {
    const lat = bookingDraft.facility.latitude;
    const lng = bookingDraft.facility.longitude;
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    Linking.openURL(url);
  };

  const handleAddToCalendar = () => {
    const title = `Parking at ${bookingDraft.facility?.name}`;
    const start = new Date(bookingDraft.start);
    const end = new Date(bookingDraft.end);
    const details = `Booking ID: ${bookingId}`;
    const location = `${bookingDraft.facility?.name} (${bookingDraft.facility?.latitude},${bookingDraft.facility?.longitude})`;
    const url = toGoogleCalendarUrl({ title, start, end, details, location });
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <View style={styles.qrBox}>
        <QRCode value={qrPayload} size={220} />
      </View>
      <Text style={styles.title}>Booking Confirmed</Text>
      <Text style={styles.sub}>ID: {bookingId}</Text>
      <Text style={styles.sub}>{fmt(bookingDraft.start)} → {fmt(bookingDraft.end)}</Text>
      <Text style={styles.note}>Show this QR at entry booth</Text>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn} onPress={handleViewOnMap}><Text style={styles.actionText}>View on Map</Text></TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={handleShare}><Text style={styles.actionText}>Share QR</Text></TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={handleDirections}><Text style={styles.actionText}>Get Directions</Text></TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={handleAddToCalendar}><Text style={styles.actionText}>Add to Calendar</Text></TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, alignItems: 'center', backgroundColor: '#f5f5f5' },
  qrBox: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginTop: 20, marginBottom: 16 },
  title: { fontSize: 18, fontWeight: '700', color: '#2c3e50' },
  sub: { color: '#7f8c8d', marginTop: 4 },
  note: { marginTop: 10, color: '#2c3e50', fontWeight: '600' },
  actions: { marginTop: 20, width: '100%' },
  actionBtn: { backgroundColor: '#3498db', paddingVertical: 12, borderRadius: 8, alignItems: 'center', marginBottom: 10 },
  actionText: { color: '#fff', fontWeight: '700' },
});
