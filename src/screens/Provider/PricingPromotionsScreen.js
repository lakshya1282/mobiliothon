import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useApp } from '../../context/AppContext';

export default function PricingPromotionsScreen() {
  const route = useRoute();
  const { provider, setPricing, addPromo } = useApp();
  const id = route.params?.id;
  const facility = provider.facilities.find((f) => f.id === id) || provider.facilities[0];

  const [hourly, setHourly] = useState(String(facility.pricing?.hourly || 20));
  const [daily, setDaily] = useState(String(facility.pricing?.daily || 200));
  const [weekend, setWeekend] = useState(String(facility.pricing?.weekendMultiplier || 1.2));

  const [promoCode, setPromoCode] = useState('WELCOME10');
  const [promoPct, setPromoPct] = useState('10');

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Pricing</Text>
        <TextInput value={hourly} onChangeText={setHourly} style={styles.input} keyboardType="decimal-pad" placeholder="Hourly rate" />
        <TextInput value={daily} onChangeText={setDaily} style={styles.input} keyboardType="decimal-pad" placeholder="Daily rate" />
        <TextInput value={weekend} onChangeText={setWeekend} style={styles.input} keyboardType="decimal-pad" placeholder="Weekend multiplier" />
        <TouchableOpacity style={styles.primaryBtn} onPress={()=> setPricing(facility.id, { hourly: Number(hourly), daily: Number(daily), weekendMultiplier: Number(weekend) })}>
          <Text style={styles.primaryBtnText}>Save Pricing</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Promotions</Text>
        {facility.promos?.map((p, idx) => (
          <Text key={idx} style={styles.sub}>{p.code} — {p.discountPct}% off</Text>
        ))}
        <View style={styles.rowBetween}>
          <TextInput value={promoCode} onChangeText={setPromoCode} style={[styles.input, styles.half]} placeholder="Code" />
          <TextInput value={promoPct} onChangeText={setPromoPct} style={[styles.input, styles.half]} keyboardType="number-pad" placeholder="%" />
        </View>
        <TouchableOpacity style={styles.secondaryBtn} onPress={()=> addPromo(facility.id, { code: promoCode, discountPct: Number(promoPct) })}>
          <Text style={styles.secondaryBtnText}>Add Promo</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 12, marginBottom: 12 },
  title: { fontSize: 16, fontWeight: '700', color: '#2c3e50', marginBottom: 8 },
  sub: { color: '#7f8c8d', marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ecf0f1', borderRadius: 8, padding: 10, backgroundColor: '#fff', marginBottom: 8 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  half: { flex: 1 },
  primaryBtn: { backgroundColor: '#27ae60', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  primaryBtnText: { color: '#fff', fontWeight: '700' },
  secondaryBtn: { backgroundColor: '#E6F4FE', paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
  secondaryBtnText: { color: '#3498db', fontWeight: '700' },
});