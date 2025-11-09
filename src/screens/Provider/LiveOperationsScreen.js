import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useApp } from '../../context/AppContext';

export default function LiveOperationsScreen() {
  const { provider } = useApp();
  const active = provider.bookings.filter((b) => b.status === 'active');

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Active vehicles</Text>
        {active.map((b) => (
          <Text key={b.id} style={styles.sub}>{b.user} — {b.zoneId}</Text>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Occupied / Free</Text>
        <Text style={styles.large}>{active.length} / {provider.facilities.reduce((s,f)=>s+(f.totalSlots||f.zones.reduce((a,z)=>a+z.slotCount,0)),0)}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>QR Scan Panel</Text>
        <TouchableOpacity style={styles.primaryBtn}>
          <Text style={styles.primaryBtnText}>Open Scanner (coming soon)</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Entry/Exit Logs</Text>
        {active.map((b) => (
          <Text key={b.id} style={styles.sub}>[{new Date().toLocaleTimeString()}] {b.user} - ENTER</Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 12, marginBottom: 12 },
  title: { fontSize: 16, fontWeight: '700', color: '#2c3e50' },
  sub: { color: '#7f8c8d' },
  large: { fontSize: 20, fontWeight: '800', color: '#2c3e50', marginTop: 6 },
  primaryBtn: { backgroundColor: '#3498db', paddingVertical: 12, borderRadius: 8, alignItems: 'center', marginTop: 8 },
  primaryBtnText: { color: '#fff', fontWeight: '700' },
});