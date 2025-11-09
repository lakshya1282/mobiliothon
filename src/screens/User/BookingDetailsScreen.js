import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useApp } from '../../context/AppContext';
import { useRoute, useNavigation } from '@react-navigation/native';

function hoursDiff(start, end) {
  const ms = Math.max(0, end - start);
  return Math.max(1, Math.ceil(ms / (1000 * 60 * 60)));
}

export default function BookingDetailsScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { bookingDraft, setBookingDraft, session } = useApp();
  const facility = route.params?.facility || bookingDraft.facility;

  const [start, setStart] = useState(bookingDraft.start || new Date());
  const [end, setEnd] = useState(bookingDraft.end || new Date(Date.now() + 60 * 60 * 1000));
  const [showStart, setShowStart] = useState(false);
  const [showEnd, setShowEnd] = useState(false);
  const [vehicleId, setVehicleId] = useState(bookingDraft.vehicleId || (session?.user?.defaultVehicleId || null));

  const predictedAvailability = useMemo(() => {
    if (!facility || !start || !end) return null;
    // naive prediction: if hours between 8-20 keep availability at 70% else 90%
    const hour = start.getHours();
    const busy = hour >= 10 && hour <= 20;
    const factor = busy ? 0.7 : 0.9;
    const predicted = Math.floor(facility.availableSlots * factor);
    return predicted > 0 ? { ok: true, count: predicted } : { ok: false, count: 0 };
  }, [facility, start, end]);

  const estimated = useMemo(() => {
    if (!facility || !start || !end) return { base: 0, tax: 0, total: 0 };
    const hrs = hoursDiff(start, end);
    const base = hrs * (facility.price || 5);
    const tax = Math.round(base * 0.18 * 100) / 100;
    const total = Math.round((base + tax) * 100) / 100;
    return { base, tax, total, hrs };
  }, [facility, start, end]);

  const handleContinue = () => {
    if (!facility || !start || !end || !vehicleId) {
      Alert.alert('Fill out the details');
      return;
    }
    setBookingDraft((prev) => ({
      ...prev,
      facility,
      start,
      end,
      vehicleId,
      estimated,
      predictedAvailability,
    }));
    navigation.navigate('PaymentMethod');
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Facility</Text>
        <Text style={styles.value}>{facility?.name || '-'}</Text>
      </View>

      <View style={styles.row}>
        <View style={[styles.card, { flex: 1, marginRight: 6 }]}> 
          <Text style={styles.label}>Start</Text>
          <TouchableOpacity onPress={() => setShowStart(true)}>
            <Text style={styles.value}>{start.toLocaleString()}</Text>
          </TouchableOpacity>
        </View>
        <View style={[styles.card, { flex: 1, marginLeft: 6 }]}> 
          <Text style={styles.label}>End</Text>
          <TouchableOpacity onPress={() => setShowEnd(true)}>
            <Text style={styles.value}>{end.toLocaleString()}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {showStart && (
        <DateTimePicker
          value={start}
          mode="datetime"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          onChange={(_, d) => {
            setShowStart(false);
            if (d) {
              setStart(d);
              if (d >= end) setEnd(new Date(d.getTime() + 60 * 60 * 1000));
            }
          }}
        />
      )}
      {showEnd && (
        <DateTimePicker
          value={end}
          mode="datetime"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          minimumDate={new Date(start.getTime() + 15 * 60 * 1000)}
          onChange={(_, d) => {
            setShowEnd(false);
            if (d) setEnd(d);
          }}
        />
      )}

      {predictedAvailability && (
        <View style={[styles.chip, predictedAvailability.ok ? styles.chipOk : styles.chipNo]}>
          <Text style={predictedAvailability.ok ? styles.chipOkText : styles.chipNoText}>
            {predictedAvailability.ok ? `Likely available (${predictedAvailability.count}+)` : 'Likely full'}
          </Text>
        </View>
      )}

      <View style={styles.card}>
        <Text style={styles.label}>Vehicle</Text>
        <VehiclePicker value={vehicleId} onChange={setVehicleId} />
      </View>

      <View style={styles.footer}>
        <View style={styles.estimateBox}>
          <Text style={styles.estimateText}>Estimated: ₹{estimated.total} ({estimated.hrs || 1}h)</Text>
          <Text style={styles.estimateSub}>Base ₹{estimated.base} + Tax ₹{estimated.tax}</Text>
        </View>
        <TouchableOpacity style={styles.primaryBtn} onPress={handleContinue}>
          <Text style={styles.primaryBtnText}>CONTINUE</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function VehiclePicker({ value, onChange }) {
  const { vehicles, addVehicle } = useApp();
  const [newPlate, setNewPlate] = useState('');
  const [newType, setNewType] = useState('car');

  return (
    <View>
      {vehicles.map((v) => (
        <TouchableOpacity key={v.id} style={styles.radioRow} onPress={() => onChange(v.id)}>
          <View style={[styles.radio, value === v.id && styles.radioActive]} />
          <Text style={styles.radioText}>{v.label}</Text>
        </TouchableOpacity>
      ))}

      <View style={styles.addVehicleBox}>
        <TextInput
          placeholder="Plate number (e.g., DL8CAF1234)"
          value={newPlate}
          onChangeText={setNewPlate}
          style={styles.input}
        />
        <View style={styles.rowBetween}>
          <TouchableOpacity
            style={[styles.typeChip, newType === 'car' && styles.typeChipActive]}
            onPress={() => setNewType('car')}
          >
            <Text style={newType === 'car' ? styles.typeChipActiveText : styles.typeChipText}>Car</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.typeChip, newType === 'two_wheeler' && styles.typeChipActive]}
            onPress={() => setNewType('two_wheeler')}
          >
            <Text style={newType === 'two_wheeler' ? styles.typeChipActiveText : styles.typeChipText}>Two-Wheeler</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => {
            if (!newPlate) {
              Alert.alert('Enter plate number');
              return;
            }
            const id = addVehicle({ plate: newPlate, type: newType });
            onChange(id);
            setNewPlate('');
          }}
        >
          <Text style={styles.secondaryBtnText}>+ Add Vehicle</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 10, marginBottom: 12 },
  label: { color: '#7f8c8d', fontSize: 12, marginBottom: 6 },
  value: { color: '#2c3e50', fontSize: 16, fontWeight: '600' },
  row: { flexDirection: 'row', marginBottom: 12 },
  chip: { alignSelf: 'flex-start', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 16, marginBottom: 12 },
  chipOk: { backgroundColor: '#EAF8EE' },
  chipNo: { backgroundColor: '#FDEDEC' },
  chipOkText: { color: '#27ae60', fontWeight: '700' },
  chipNoText: { color: '#e74c3c', fontWeight: '700' },
  radioRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  radio: { width: 18, height: 18, borderRadius: 9, borderWidth: 2, borderColor: '#3498db', marginRight: 10 },
  radioActive: { backgroundColor: '#3498db' },
  radioText: { color: '#2c3e50', fontSize: 14 },
  addVehicleBox: { marginTop: 8 },
  input: { borderWidth: 1, borderColor: '#ecf0f1', borderRadius: 8, padding: 10, marginBottom: 8, backgroundColor: '#fff' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  typeChip: { flex: 1, borderWidth: 1, borderColor: '#3498db', borderRadius: 18, paddingVertical: 8, marginHorizontal: 4, alignItems: 'center' },
  typeChipActive: { backgroundColor: '#3498db' },
  typeChipText: { color: '#3498db', fontWeight: '700' },
  typeChipActiveText: { color: '#fff', fontWeight: '700' },
  footer: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: 12, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#ecf0f1' },
  estimateBox: { marginBottom: 8 },
  estimateText: { fontSize: 16, fontWeight: '700', color: '#2c3e50' },
  estimateSub: { fontSize: 12, color: '#7f8c8d' },
  primaryBtn: { backgroundColor: '#3498db', paddingVertical: 14, borderRadius: 8, alignItems: 'center' },
  primaryBtnText: { color: '#fff', fontWeight: '700', letterSpacing: 0.3 },
  secondaryBtn: { backgroundColor: '#E6F4FE', paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
  secondaryBtnText: { color: '#3498db', fontWeight: '700' },
});
