import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useApp } from '../../context/AppContext';

export default function ReportsAnalyticsScreen() {
  const { provider } = useApp();
  const occupancy = 68; // mock
  const peak = '5pm-7pm';
  const revenueToday = 1240;

  return (
    <View style={styles.container}>
      <View style={styles.card}><Text style={styles.title}>Occupancy</Text><Text style={styles.large}>{occupancy}%</Text></View>
      <View style={styles.card}><Text style={styles.title}>Peak hour</Text><Text style={styles.large}>{peak}</Text></View>
      <View style={styles.card}><Text style={styles.title}>Revenue today</Text><Text style={styles.large}>₹{revenueToday}</Text></View>
      <View style={styles.card}><Text style={styles.title}>Trend</Text><Text style={styles.sub}>Bookings rising vs last week</Text></View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 12, marginBottom: 12 },
  title: { fontSize: 16, fontWeight: '700', color: '#2c3e50' },
  sub: { color: '#7f8c8d' },
  large: { fontSize: 20, fontWeight: '800', color: '#2c3e50', marginTop: 6 },
});