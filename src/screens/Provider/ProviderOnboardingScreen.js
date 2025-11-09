import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useApp } from '../../context/AppContext';

export default function ProviderOnboardingScreen() {
  const { provider, setProvider } = useApp();
  const [name, setName] = useState(provider.verification.name || '');
  const [gst, setGst] = useState(provider.verification.gst || '');
  const [address, setAddress] = useState(provider.verification.address || '');
  const status = provider.verification.status;

  const submit = () => {
    if (!name || !gst || !address) return Alert.alert('Fill all details');
    setProvider((p)=> ({ ...p, verification: { ...p.verification, name, gst, address, status: 'Pending' } }));
    Alert.alert('Submitted for verification');
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Business Details</Text>
        <TextInput placeholder="Business name" value={name} onChangeText={setName} style={styles.input} />
        <TextInput placeholder="GST" value={gst} onChangeText={setGst} style={styles.input} />
        <TextInput placeholder="Address" value={address} onChangeText={setAddress} style={styles.input} />
      </View>
      <View style={styles.card}>
        <Text style={styles.title}>Documents</Text>
        <Text style={styles.sub}>Upload GST certificate, business proof (coming soon)</Text>
      </View>

      <View style={styles.statusBox}>
        <Text style={styles.statusText}>Status: {status}</Text>
      </View>

      <TouchableOpacity style={styles.primaryBtn} onPress={submit}>
        <Text style={styles.primaryBtnText}>Submit for Verification</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 12, marginBottom: 12 },
  title: { fontSize: 16, fontWeight: '700', color: '#2c3e50', marginBottom: 8 },
  sub: { color: '#7f8c8d' },
  input: { borderWidth: 1, borderColor: '#ecf0f1', borderRadius: 8, padding: 10, backgroundColor: '#fff', marginBottom: 8 },
  statusBox: { backgroundColor: '#E6F4FE', padding: 12, borderRadius: 8, alignItems: 'center', marginBottom: 12 },
  statusText: { color: '#3498db', fontWeight: '700' },
  primaryBtn: { backgroundColor: '#3498db', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  primaryBtnText: { color: '#fff', fontWeight: '700' },
});