import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { useApp } from '../../context/AppContext';

export default function StaffManagementScreen() {
  const { provider, addStaff, removeStaff } = useApp();
  const [name, setName] = useState('');
  const [role, setRole] = useState('Attendant');

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Invite Staff</Text>
        <TextInput placeholder="Full name" value={name} onChangeText={setName} style={styles.input} />
        <TextInput placeholder="Role (Admin/Manager/Attendant)" value={role} onChangeText={setRole} style={styles.input} />
        <TouchableOpacity style={styles.primaryBtn} onPress={()=>{
          if(!name) return Alert.alert('Enter name');
          addStaff({ name, role });
          setName('');
        }}>
          <Text style={styles.primaryBtnText}>Invite</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Staff List</Text>
        {provider.staff.map((s)=> (
          <View key={s.id} style={styles.rowBetween}>
            <Text>{s.name} — {s.role}</Text>
            <TouchableOpacity onPress={()=>removeStaff(s.id)}><Text style={styles.linkDanger}>Remove</Text></TouchableOpacity>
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
  linkDanger: { color: '#e74c3c', fontWeight: '700' },
});
