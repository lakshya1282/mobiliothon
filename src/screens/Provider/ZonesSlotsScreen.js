import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useApp } from '../../context/AppContext';

export default function ZonesSlotsScreen() {
  const route = useRoute();
  const { provider, addZone } = useApp();
  const id = route.params?.id;
  const facility = provider.facilities.find((f) => f.id === id) || provider.facilities[0];

  const [zoneName, setZoneName] = useState('New Zone');
  const [slotCount, setSlotCount] = useState('10');
  const [types, setTypes] = useState('car');

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{facility.name}</Text>
        {facility.zones.map((z) => (
          <View key={z.id} style={styles.rowBetween}>
            <Text>{z.name} — {z.slotCount} slots ({z.types.join(',')})</Text>
            <View style={styles.pill}><Text style={styles.pillText}>Active</Text></View>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Add Zone</Text>
        <TextInput value={zoneName} onChangeText={setZoneName} style={styles.input} placeholder="Zone name" />
        <TextInput value={slotCount} onChangeText={setSlotCount} style={styles.input} placeholder="Slot count" keyboardType="number-pad" />
        <TextInput value={types} onChangeText={setTypes} style={styles.input} placeholder="Types (car,bike,ev)" />
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => addZone(facility.id, { name: zoneName, slotCount: Number(slotCount), types: types.split(',').map((t)=>t.trim()) })}
        >
          <Text style={styles.primaryBtnText}>Add Zone</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 12, marginBottom: 12 },
  title: { fontSize: 16, fontWeight: '700', color: '#2c3e50', marginBottom: 8 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#2c3e50', marginBottom: 8 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  pill: { backgroundColor: '#E6F4FE', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  pillText: { color: '#3498db', fontWeight: '700' },
  input: { borderWidth: 1, borderColor: '#ecf0f1', borderRadius: 8, padding: 10, backgroundColor: '#fff', marginBottom: 8 },
  primaryBtn: { backgroundColor: '#3498db', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  primaryBtnText: { color: '#fff', fontWeight: '700' },
});