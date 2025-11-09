import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useRoute } from '@react-navigation/native';
import { useApp } from '../../context/AppContext';

export default function AvailabilityOverridesScreen() {
  const route = useRoute();
  const { provider, updateFacility } = useApp();
  const id = route.params?.id;
  const facility = provider.facilities.find((f) => f.id === id) || provider.facilities[0];

  const [level, setLevel] = useState('Medium'); // Low/Medium/High
  const [maintenance, setMaintenance] = useState(null);
  const [showPicker, setShowPicker] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Predicted availability</Text>
        <View style={styles.rowBetween}>
          {['Low','Medium','High'].map((l) => (
            <TouchableOpacity key={l} style={[styles.chip, level===l && styles.chipActive]} onPress={()=>setLevel(l)}>
              <Text style={level===l?styles.chipActiveText:styles.chipText}>{l}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.note}>This influences the user availability indicator</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Maintenance closure</Text>
        <TouchableOpacity style={styles.secondaryBtn} onPress={()=>setShowPicker(true)}>
          <Text style={styles.secondaryBtnText}>{maintenance? maintenance.toLocaleDateString() : 'Pick a date'}</Text>
        </TouchableOpacity>
        {showPicker && (
          <DateTimePicker value={maintenance || new Date()} mode="date" onChange={(_,d)=>{ setShowPicker(false); if(d) setMaintenance(d); }} />
        )}
      </View>

      <TouchableOpacity style={styles.primaryBtn} onPress={()=>{
        updateFacility(facility.id, { availabilityOverride: level, maintenance });
      }}>
        <Text style={styles.primaryBtnText}>Save Overrides</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 12, marginBottom: 12 },
  title: { fontSize: 16, fontWeight: '700', color: '#2c3e50', marginBottom: 8 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between' },
  chip: { flex: 1, borderWidth: 1, borderColor: '#3498db', paddingVertical: 10, borderRadius: 18, alignItems: 'center', marginHorizontal: 4 },
  chipActive: { backgroundColor: '#3498db' },
  chipText: { color: '#3498db', fontWeight: '700' },
  chipActiveText: { color: '#fff', fontWeight: '700' },
  note: { marginTop: 8, color: '#7f8c8d' },
  primaryBtn: { backgroundColor: '#3498db', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  primaryBtnText: { color: '#fff', fontWeight: '700' },
  secondaryBtn: { backgroundColor: '#E6F4FE', paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
  secondaryBtnText: { color: '#3498db', fontWeight: '700' },
});