import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { useApp } from '../../context/AppContext';
import { useNavigation } from '@react-navigation/native';

export default function PaymentMethodScreen() {
  const navigation = useNavigation();
  const { paymentMethods, addPaymentMethod, bookingDraft, setBookingDraft } = useApp();
  const [selectedPm, setSelectedPm] = useState(bookingDraft.paymentMethodId || null);
  const [showAdd, setShowAdd] = useState(false);
  const [type, setType] = useState('card');
  const [cardLast4, setCardLast4] = useState('4242');
  const [upi, setUpi] = useState('your@upi');

  const handleAddPm = () => {
    if (type === 'card' && (!cardLast4 || cardLast4.length !== 4)) {
      Alert.alert('Enter last 4 digits');
      return;
    }
    if (type === 'upi' && !upi) {
      Alert.alert('Enter UPI ID');
      return;
    }
    const id = addPaymentMethod(
      type === 'card'
        ? { type: 'card', label: `Card ending ${cardLast4}`, last4: cardLast4 }
        : { type: 'upi', label: upi }
    );
    setSelectedPm(id);
    setShowAdd(false);
  };

  const handleNext = () => {
    if (!selectedPm) {
      Alert.alert('Select or add a payment method');
      return;
    }
    setBookingDraft((prev) => ({ ...prev, paymentMethodId: selectedPm }));
    navigation.navigate('ReviewBooking');
  };

  const { base, tax, total } = bookingDraft.estimated || { base: 0, tax: 0, total: 0 };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Saved payment methods</Text>
      <View style={styles.card}>
        {paymentMethods.map((pm) => (
          <TouchableOpacity key={pm.id} style={styles.radioRow} onPress={() => setSelectedPm(pm.id)}>
            <View style={[styles.radio, selectedPm === pm.id && styles.radioActive]} />
            <Text style={styles.radioText}>{pm.label}</Text>
          </TouchableOpacity>
        ))}

        {!showAdd ? (
          <TouchableOpacity style={styles.secondaryBtn} onPress={() => setShowAdd(true)}>
            <Text style={styles.secondaryBtnText}>+ Add new payment method</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.addBox}>
            <View style={styles.rowBetween}>
              <TouchableOpacity
                style={[styles.typeChip, type === 'card' && styles.typeChipActive]}
                onPress={() => setType('card')}
              >
                <Text style={type === 'card' ? styles.typeChipActiveText : styles.typeChipText}>Card</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.typeChip, type === 'upi' && styles.typeChipActive]}
                onPress={() => setType('upi')}
              >
                <Text style={type === 'upi' ? styles.typeChipActiveText : styles.typeChipText}>UPI</Text>
              </TouchableOpacity>
            </View>
            {type === 'card' ? (
              <TextInput
                placeholder="Last 4 digits"
                keyboardType="number-pad"
                maxLength={4}
                value={cardLast4}
                onChangeText={setCardLast4}
                style={styles.input}
              />
            ) : (
              <TextInput
                placeholder="UPI ID"
                value={upi}
                onChangeText={setUpi}
                style={styles.input}
              />
            )}
            <TouchableOpacity style={styles.smallBtn} onPress={handleAddPm}>
              <Text style={styles.smallBtnText}>Save payment method</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Estimated charges</Text>
        <View style={styles.rowBetween}><Text>Base</Text><Text>₹{base}</Text></View>
        <View style={styles.rowBetween}><Text>Tax (18%)</Text><Text>₹{tax}</Text></View>
        <View style={styles.rowBetween}><Text style={{ fontWeight: '700' }}>Total</Text><Text style={{ fontWeight: '700' }}>₹{total}</Text></View>
        <Text style={styles.note}>Final amount exit par</Text>
      </View>

      <TouchableOpacity style={styles.primaryBtn} onPress={handleNext}>
        <Text style={styles.primaryBtnText}>Review booking</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 10, marginBottom: 12 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#2c3e50', marginBottom: 8 },
  radioRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  radio: { width: 18, height: 18, borderRadius: 9, borderWidth: 2, borderColor: '#3498db', marginRight: 10 },
  radioActive: { backgroundColor: '#3498db' },
  radioText: { color: '#2c3e50', fontSize: 14 },
  secondaryBtn: { backgroundColor: '#E6F4FE', paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
  secondaryBtnText: { color: '#3498db', fontWeight: '700' },
  addBox: { marginTop: 8 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  typeChip: { flex: 1, borderWidth: 1, borderColor: '#3498db', borderRadius: 18, paddingVertical: 8, marginHorizontal: 4, alignItems: 'center' },
  typeChipActive: { backgroundColor: '#3498db' },
  typeChipText: { color: '#3498db', fontWeight: '700' },
  typeChipActiveText: { color: '#fff', fontWeight: '700' },
  input: { borderWidth: 1, borderColor: '#ecf0f1', borderRadius: 8, padding: 10, marginBottom: 8, backgroundColor: '#fff' },
  smallBtn: { backgroundColor: '#3498db', paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
  smallBtnText: { color: '#fff', fontWeight: '700' },
  primaryBtn: { backgroundColor: '#3498db', paddingVertical: 14, borderRadius: 8, alignItems: 'center' },
  primaryBtnText: { color: '#fff', fontWeight: '700' },
  note: { marginTop: 6, fontSize: 12, color: '#7f8c8d' },
});