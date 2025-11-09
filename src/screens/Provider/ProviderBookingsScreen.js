import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useApp } from '../../context/AppContext';

export default function ProviderBookingsScreen() {
  const { provider } = useApp();
  return (
    <View style={styles.container}>
      {provider.bookings.map((b) => (
        <View key={b.id} style={styles.card}>
          <Text style={styles.title}>{b.id} — {b.user}</Text>
          <Text style={styles.sub}>{new Date(b.start).toLocaleString()} → {new Date(b.end).toLocaleString()}</Text>
          <Text style={styles.sub}>Zone: {b.zoneId} | Amount: ₹{b.amount} | {b.status}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 12, marginBottom: 12 },
  title: { fontSize: 16, fontWeight: '700', color: '#2c3e50' },
  sub: { color: '#7f8c8d' },
});