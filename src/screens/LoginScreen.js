import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { login as apiLogin } from '../api/client';

import * as Location from 'expo-location';
import { useApp } from '../context/AppContext';

export default function LoginScreen({ navigation, setIsLoggedIn, setUserRole }) {
  const { setSession, setUserLocation } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user'); // 'user', 'provider', 'staff'
  const [isSignUp, setIsSignUp] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    // Ask for location at login
    let coords = null;
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const loc = await Location.getCurrentPositionAsync({});
        coords = { lat: loc.coords.latitude, lng: loc.coords.longitude };
        setUserLocation(coords);
      }
    } catch {}

    // Try backend login to store location server-side
    try {
      const data = await apiLogin({ email, password, location: coords });
      setSession({ token: data.token, user: data.user });
    } catch (e) {
      // fallback local session
      setSession({ token: null, user: { email, role } });
    }

    // Proceed to app
    if (setIsLoggedIn && setUserRole) {
      setUserRole(role);
      setIsLoggedIn(true);
    }
    console.log(`Login as ${role}: ${email}`);
  };

  const handleSignUp = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    console.log(`Sign up as ${role}: ${email}`);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Parking App</Text>
          <Text style={styles.subtitle}>Find Your Perfect Spot</Text>
        </View>

        <View style={styles.roleSection}>
          <Text style={styles.roleLabel}>Select Your Role:</Text>
          <View style={styles.roleButtons}>
            <TouchableOpacity
              style={[
                styles.roleButton,
                role === 'user' && styles.roleButtonActive,
              ]}
              onPress={() => setRole('user')}
            >
              <Text
                style={[
                  styles.roleButtonText,
                  role === 'user' && styles.roleButtonTextActive,
                ]}
              >
                User
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.roleButton,
                role === 'provider' && styles.roleButtonActive,
              ]}
              onPress={() => setRole('provider')}
            >
              <Text
                style={[
                  styles.roleButtonText,
                  role === 'provider' && styles.roleButtonTextActive,
                ]}
              >
                Provider
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.roleButton,
                role === 'staff' && styles.roleButtonActive,
              ]}
              onPress={() => setRole('staff')}
            >
              <Text
                style={[
                  styles.roleButtonText,
                  role === 'staff' && styles.roleButtonTextActive,
                ]}
              >
                Staff
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.formSection}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            editable={!isSignUp}
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={isSignUp ? handleSignUp : handleLogin}
          >
            <Text style={styles.primaryButtonText}>
              {isSignUp ? 'Sign Up' : 'Login'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setIsSignUp(!isSignUp)}>
            <Text style={styles.toggleText}>
              {isSignUp
                ? 'Already have an account? Login'
                : "Don't have an account? Sign Up"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  roleSection: {
    marginBottom: 30,
  },
  roleLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#2c3e50',
  },
  roleButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  roleButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderWidth: 2,
    borderColor: '#bdc3c7',
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  roleButtonActive: {
    borderColor: '#3498db',
    backgroundColor: '#3498db',
  },
  roleButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7f8c8d',
  },
  roleButtonTextActive: {
    color: '#ffffff',
  },
  formSection: {
    gap: 16,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#bdc3c7',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#2c3e50',
  },
  primaryButton: {
    backgroundColor: '#27ae60',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  toggleText: {
    color: '#3498db',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 12,
  },
});
