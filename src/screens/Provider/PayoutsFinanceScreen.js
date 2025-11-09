import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { useApp } from '../../context/AppContext';

export default function PayoutsFinanceScreen() {
  const { provider, setProvider } = useApp();
  const [bank, setBank] = useState(provider.payouts.bank);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Earnings</Text>
        <Text style={styles.sub}>Balance: ₹{provider.payouts.balance}</Text>
        <Text style={styles.sub}>Last payout: ₹{provider.payouts.lastPayout}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Bank Account</Text>
        <TextInput placeholder="Account Name" value={bank.accountName} onChangeText={(v)=>setBank({ ...bank, accountName: v })} style={styles.input} />
        <TextInput placeholder="Account No" value={bank.accountNo} onChangeText={(v)=>setBank({ ...bank, accountNo: v })} style={styles.input} />
        <TextInput placeholder="IFSC" value={bank.ifsc} onChangeText={(v)=>setBank({ ...bank, ifsc: v })} style={styles.input} />
        <TouchableOpacity style={styles.primaryBtn} onPress={()=> setProvider((p)=> ({ ...p, payouts: { ...p.payouts, bank } }))}>
          <Text style={styles.primaryBtnText}>Save Bank Details</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 12, marginBottom: 12 },
  title: { fontSize: 16, fontWeight: '700', color: '#2c3e50', marginBottom: 8 },
  sub: { color: '#7f8c8d' },
  input: { borderWidth: 1, borderColor: '#ecf0f1', borderRadius: 8, padding: 10, backgroundColor: '#fff', marginBottom: 8 },
  primaryBtn: { backgroundColor: '#3498db', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  primaryBtnText: { color: '#fff', fontWeight: '700' },
});