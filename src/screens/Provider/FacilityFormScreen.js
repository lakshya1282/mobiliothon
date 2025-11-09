import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, Platform } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useApp } from '../../context/AppContext';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function FacilityFormScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { provider, addFacility, updateFacility } = useApp();
  const id = route.params?.id;
  const existing = provider.facilities.find((f) => f.id === id);

  const [name, setName] = useState(existing?.name || '');
  const [desc, setDesc] = useState(existing?.description || '');
  const [address, setAddress] = useState(existing?.address || '');
  const [lat, setLat] = useState(String(existing?.latitude || ''));
  const [lng, setLng] = useState(String(existing?.longitude || ''));
  const [slots, setSlots] = useState(String(existing?.totalSlots || ''));
  const [opening, setOpening] = useState(existing?.openingHours || '24x7');

  const handleSave = () => {
    if (!name || !address || !slots) {
      Alert.alert('Please fill required fields (name, address, slots)');
      return;
    }
    const payload = {
      name,
      description: desc,
      address,
      latitude: Number(lat) || 0,
      longitude: Number(lng) || 0,
      totalSlots: Number(slots),
      openingHours: opening,
    };
    if (existing) {
      updateFacility(existing.id, payload);
    } else {
      const newId = addFacility(payload);
    }
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Name</Text>
        <TextInput value={name} onChangeText={setName} style={styles.input} placeholder="Facility name" />

        <Text style={styles.label}>Description</Text>
        <TextInput value={desc} onChangeText={setDesc} style={[styles.input, { height: 80 }]} multiline placeholder="About the facility" />

        <Text style={styles.label}>Address</Text>
        <TextInput value={address} onChangeText={setAddress} style={styles.input} placeholder="Street address" />

        <Text style={styles.label}>Location (lat/lng)</Text>
        <View style={styles.rowBetween}>
          <TextInput value={lat} onChangeText={setLat} style={[styles.input, styles.half]} placeholder="Latitude" keyboardType="decimal-pad" />
          <TextInput value={lng} onChangeText={setLng} style={[styles.input, styles.half]} placeholder="Longitude" keyboardType="decimal-pad" />
        </View>

        <Text style={styles.label}>Total Slots</Text>
        <TextInput value={slots} onChangeText={setSlots} style={styles.input} placeholder="e.g. 120" keyboardType="number-pad" />

        <Text style={styles.label}>Opening Hours</Text>
        <TextInput value={opening} onChangeText={setOpening} style={styles.input} placeholder="e.g. 24x7 or 9am-10pm" />

        <TouchableOpacity style={styles.primaryBtn} onPress={handleSave}>
          <Text style={styles.primaryBtnText}>Save Facility</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 12, marginBottom: 12 },
  label: { color: '#7f8c8d', marginTop: 8, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ecf0f1', borderRadius: 8, padding: 10, backgroundColor: '#fff' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  half: { flex: 1 },
  primaryBtn: { backgroundColor: '#27ae60', paddingVertical: 12, borderRadius: 8, alignItems: 'center', marginTop: 12 },
  primaryBtnText: { color: '#fff', fontWeight: '700' },
});
