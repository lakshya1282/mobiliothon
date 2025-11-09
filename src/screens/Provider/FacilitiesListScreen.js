import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useApp } from '../../context/AppContext';

export default function FacilitiesListScreen() {
  const navigation = useNavigation();
  const { provider, deleteFacility } = useApp();

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.navigate('FacilityForm')}>
        <Text style={styles.primaryBtnText}>+ Add Facility</Text>
      </TouchableOpacity>
      {provider.facilities.map((f) => (
        <View key={f.id} style={styles.card}>
          <View style={styles.rowBetween}>
            <View>
              <Text style={styles.title}>{f.name}</Text>
              <Text style={styles.sub}>{f.address}</Text>
              <Text style={styles.sub}>Slots: {f.totalSlots || f.zones.reduce((s,z)=>s+z.slotCount,0)} | {f.status}</Text>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => navigation.navigate('FacilityForm', { id: f.id })} style={styles.linkBtn}><Text style={styles.linkText}>Edit</Text></TouchableOpacity>
              <TouchableOpacity onPress={() => Alert.alert('Delete', 'Delete facility?', [
                { text: 'Cancel' },
                { text: 'Delete', style: 'destructive', onPress: () => deleteFacility(f.id) },
              ])} style={styles.linkBtn}><Text style={[styles.linkText, { color: '#e74c3c' }]}>Delete</Text></TouchableOpacity>
            </View>
          </View>
          <View style={styles.rowBetween}>
            <TouchableOpacity style={styles.smallBtn} onPress={() => navigation.navigate('ZonesSlots', { id: f.id })}><Text style={styles.smallBtnText}>Zones & Slots</Text></TouchableOpacity>
            <TouchableOpacity style={styles.smallBtn} onPress={() => navigation.navigate('AvailabilityOverrides', { id: f.id })}><Text style={styles.smallBtnText}>Availability</Text></TouchableOpacity>
            <TouchableOpacity style={styles.smallBtn} onPress={() => navigation.navigate('PricingPromotions', { id: f.id })}><Text style={styles.smallBtnText}>Pricing</Text></TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  primaryBtn: { backgroundColor: '#3498db', paddingVertical: 12, borderRadius: 8, alignItems: 'center', marginBottom: 12 },
  primaryBtnText: { color: '#fff', fontWeight: '700' },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 12, marginBottom: 12 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 },
  title: { fontSize: 16, fontWeight: '700', color: '#2c3e50' },
  sub: { color: '#7f8c8d' },
  actions: { flexDirection: 'row', gap: 12 },
  linkBtn: { padding: 8 },
  linkText: { color: '#3498db', fontWeight: '700' },
  smallBtn: { backgroundColor: '#E6F4FE', paddingVertical: 8, paddingHorizontal: 10, borderRadius: 8 },
  smallBtnText: { color: '#3498db', fontWeight: '700' },
});
