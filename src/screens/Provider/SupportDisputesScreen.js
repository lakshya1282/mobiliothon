import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { useApp } from '../../context/AppContext';

export default function SupportDisputesScreen() {
  const { provider, setProvider } = useApp();
  const [note, setNote] = useState('');

  const addComplaint = () => {
    const d = { id: `cmp${Date.now()}`, bookingId: 'BKGxxxx', user: 'User', note, status: 'open' };
    setProvider((p)=> ({ ...p, disputes: [...p.disputes, d] }));
    setNote('');
  };

  const resolve = (id) => setProvider((p)=> ({ ...p, disputes: p.disputes.map((d)=> d.id===id? { ...d, status: 'resolved' } : d) }));

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>New Complaint</Text>
        <TextInput placeholder="Describe issue" value={note} onChangeText={setNote} style={[styles.input,{height:80}]} multiline />
        <TouchableOpacity style={styles.primaryBtn} onPress={addComplaint}><Text style={styles.primaryBtnText}>Add Complaint</Text></TouchableOpacity>
      </View>
      <View style={styles.card}>
        <Text style={styles.title}>Complaints</Text>
        {provider.disputes.map((d)=> (
          <View key={d.id} style={styles.rowBetween}>
            <Text>#{d.id} — {d.status}</Text>
            <TouchableOpacity onPress={()=>resolve(d.id)}><Text style={styles.link}>Resolve</Text></TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 12, marginBottom: 12 },
  title: { fontSize: 16, fontWeight: '700', color: '#2c3e50', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#ecf0f1', borderRadius: 8, padding: 10, backgroundColor: '#fff', marginBottom: 8 },
  primaryBtn: { backgroundColor: '#3498db', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  primaryBtnText: { color: '#fff', fontWeight: '700' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  link: { color: '#3498db', fontWeight: '700' },
});