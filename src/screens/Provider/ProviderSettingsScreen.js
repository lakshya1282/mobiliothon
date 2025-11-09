import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { useApp } from '../../context/AppContext';

export default function ProviderSettingsScreen() {
  const { provider, setProvider } = useApp();
  const [name, setName] = useState(provider.verification.name);
  const [gst, setGst] = useState(provider.verification.gst);
  const [address, setAddress] = useState(provider.verification.address);
  const [refundPolicy, setRefundPolicy] = useState(provider.settings.refundPolicy);
  const [email, setEmail] = useState(provider.settings.notifications.email);
  const [sms, setSms] = useState(provider.settings.notifications.sms);

  const save = () => {
    setProvider((p)=> ({
      ...p,
      verification: { ...p.verification, name, gst, address },
      settings: { ...p.settings, refundPolicy, notifications: { email, sms } },
    }));
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Business Info</Text>
        <TextInput placeholder="Business name" value={name} onChangeText={setName} style={styles.input} />
        <TextInput placeholder="GST" value={gst} onChangeText={setGst} style={styles.input} />
        <TextInput placeholder="Address" value={address} onChangeText={setAddress} style={styles.input} />
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Policies & Notifications</Text>
        <TextInput placeholder="Refund policy" value={refundPolicy} onChangeText={setRefundPolicy} style={styles.input} />
        <View style={styles.rowBetween}>
          <TouchableOpacity style={[styles.toggle, email && styles.toggleActive]} onPress={()=>setEmail(!email)}>
            <Text style={email? styles.toggleActiveText: styles.toggleText}>Email</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.toggle, sms && styles.toggleActive]} onPress={()=>setSms(!sms)}>
            <Text style={sms? styles.toggleActiveText: styles.toggleText}>SMS</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity style={styles.primaryBtn} onPress={save}>
        <Text style={styles.primaryBtnText}>Save Settings</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f5f5' },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 12, marginBottom: 12 },
  title: { fontSize: 16, fontWeight: '700', color: '#2c3e50', marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#ecf0f1', borderRadius: 8, padding: 10, backgroundColor: '#fff', marginBottom: 8 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  toggle: { flex: 1, borderWidth: 1, borderColor: '#3498db', paddingVertical: 10, borderRadius: 18, alignItems: 'center' },
  toggleActive: { backgroundColor: '#3498db' },
  toggleText: { color: '#3498db', fontWeight: '700' },
  toggleActiveText: { color: '#fff', fontWeight: '700' },
  primaryBtn: { backgroundColor: '#27ae60', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  primaryBtnText: { color: '#fff', fontWeight: '700' },
})