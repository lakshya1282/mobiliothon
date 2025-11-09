import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useApp } from '../../context/AppContext';

export default function ProviderHomeScreen() {
  const navigation = useNavigation();
  const { provider } = useApp();

  const todayBookings = provider.bookings.filter((b) => {
    const d = new Date(b.start);
    const now = new Date();
    return d.toDateString() === now.toDateString();
  });

  const totalSlots = provider.facilities.reduce((sum, f) => sum + (f.totalSlots || f.zones.reduce((s,z)=>s+z.slotCount,0)), 0);
  const occupied = Math.floor(totalSlots * 0.35);
  const revenue = provider.transactions.reduce((sum, t) => sum + t.amount, 0);

  const Quick = ({ title, sub, onPress }) => (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardSub}>{sub}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Overview</Text>
      <View style={styles.row}>
        <View style={[styles.stat, { backgroundColor: '#E6F4FE' }]}> 
          <Text style={styles.statNum}>{todayBookings.length}</Text>
          <Text style={styles.statLabel}>Today’s bookings</Text>
        </View>
        <View style={[styles.stat, { backgroundColor: '#EAF8EE' }]}> 
          <Text style={styles.statNum}>{occupied}/{totalSlots}</Text>
          <Text style={styles.statLabel}>Current occupancy</Text>
        </View>
      </View>
      <View style={[styles.stat, { backgroundColor: '#FFF4E5' }]}> 
        <Text style={styles.statNum}>₹{revenue}</Text>
        <Text style={styles.statLabel}>Total revenue</Text>
      </View>

      <Text style={styles.header}>Shortcuts</Text>
      <Quick title="Add facility" sub="Create a new parking location" onPress={() => navigation.navigate('FacilityForm')} />
      <Quick title="Facilities" sub="Manage locations" onPress={() => navigation.navigate('FacilitiesList')} />
      <Quick title="Bookings" sub="View all bookings" onPress={() => navigation.navigate('ProviderBookings')} />
      <Quick title="Live Operations" sub="Realtime status" onPress={() => navigation.navigate('LiveOperations')} />
      <Quick title="Staff" sub="Manage team" onPress={() => navigation.navigate('StaffManagement')} />
      <Quick title="Finance" sub="Payouts & transactions" onPress={() => navigation.navigate('PayoutsFinance')} />
      <Quick title="Reports" sub="Analytics" onPress={() => navigation.navigate('ReportsAnalytics')} />
      <Quick title="Support" sub="Complaints & disputes" onPress={() => navigation.navigate('SupportDisputes')} />
      <Quick title="Settings" sub="Business profile & policy" onPress={() => navigation.navigate('ProviderSettings')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#f5f5f5' },
  header: { fontSize: 18, fontWeight: '700', color: '#2c3e50', marginVertical: 12 },
  row: { flexDirection: 'row', gap: 12 },
  stat: { flex: 1, padding: 16, borderRadius: 12, marginBottom: 12 },
  statNum: { fontSize: 20, fontWeight: '800', color: '#2c3e50' },
  statLabel: { color: '#7f8c8d', marginTop: 4 },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 12, marginBottom: 10 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#2c3e50' },
  cardSub: { color: '#7f8c8d', marginTop: 4 },
});
