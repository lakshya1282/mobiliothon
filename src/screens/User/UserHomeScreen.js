import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  FlatList,
  Image,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import * as Location from 'expo-location';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useApp } from '../../context/AppContext';
import { fetchNearbyFacilities } from '../../api/client';

const { width, height } = Dimensions.get('window');

// Mock data for parking spaces
const MOCK_PARKING_SPACES = [
  {
    id: 1,
    name: 'Downtown Plaza Parking',
    latitude: 40.7128,
    longitude: -74.006,
    totalSlots: 50,
    availableSlots: 12,
    price: 5,
    category: 'shopping',
    distance: '0.5 km',
    rating: 4.5,
  },
  {
    id: 2,
    name: 'Mall Parking Garage',
    latitude: 40.758,
    longitude: -73.9855,
    totalSlots: 200,
    availableSlots: 45,
    price: 8,
    category: 'shopping',
    distance: '0.8 km',
    rating: 4.2,
  },
  {
    id: 3,
    name: 'Hospital Parking',
    latitude: 40.7505,
    longitude: -73.9972,
    totalSlots: 100,
    availableSlots: 8,
    price: 3,
    category: 'hospitals',
    distance: '1.2 km',
    rating: 3.8,
  },
  {
    id: 4,
    name: 'Restaurant Zone',
    latitude: 40.7614,
    longitude: -73.9776,
    totalSlots: 30,
    availableSlots: 5,
    price: 4,
    category: 'restro',
    distance: '1.5 km',
    rating: 4.1,
  },
  {
    id: 5,
    name: 'Gym Parking',
    latitude: 40.7489,
    longitude: -73.968,
    totalSlots: 60,
    availableSlots: 22,
    price: 2,
    category: 'gym',
    distance: '0.3 km',
    rating: 4.0,
  },
];

const FILTERS = [
  { name: 'Restro', icon: 'silverware-fork-knife', category: 'restro' },
  { name: 'Hotels', icon: 'hotel', category: 'hotels' },
  { name: 'Shopping', icon: 'shopping-outline', category: 'shopping' },
  { name: 'Hospitals', icon: 'hospital-box', category: 'hospitals' },
  { name: 'Theatres', icon: 'movie', category: 'theatres' },
  { name: 'Gym', icon: 'dumbbell', category: 'gym' },
];

export default function UserHomeScreen() {
  const [selectedFilter, setSelectedFilter] = useState(null);
  const { userLocation } = useApp();
  const [mapRegion, setMapRegion] = useState({
    latitude: userLocation?.lat || 40.7128,
    longitude: userLocation?.lng || -74.006,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });
  const [hasLocationPermission, setHasLocationPermission] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setHasLocationPermission(false);
        return;
      }
      setHasLocationPermission(true);

      const current = await Location.getCurrentPositionAsync({});
      const nextRegion = {
        latitude: current.coords.latitude,
        longitude: current.coords.longitude,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      };
      setMapRegion(nextRegion);
      if (mapRef.current) {
        mapRef.current.animateToRegion(nextRegion, 500);
      }

      // Watch location changes for real-time updates
      const subscription = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.Balanced, distanceInterval: 10 },
        (loc) => {
          const updated = {
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
            latitudeDelta: 0.02,
            longitudeDelta: 0.02,
          };
          setMapRegion((prev) => ({ ...prev, ...updated }));
        }
      );

      return () => {
        subscription && subscription.remove();
      };
    })();
  }, []);

  const navigation = useNavigation();
  const route = useRoute();
  const mapRef = useRef(null);

  // center map if coming from success screen
  React.useEffect(() => {
    const centerOn = route.params?.centerOn;
    if (centerOn && mapRef.current) {
      const nextRegion = {
        latitude: centerOn.lat,
        longitude: centerOn.lng,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      };
      setMapRegion(nextRegion);
      mapRef.current.animateToRegion(nextRegion, 500);
      // clear param so it doesn't repeat
      navigation.setParams({ centerOn: undefined });
    }
  }, [route.params?.centerOn]);

  const [parkingSpaces, setParkingSpaces] = useState(MOCK_PARKING_SPACES);
  // Apply client-side filter as a fallback and for mock data
  const filteredParkingSpaces = selectedFilter
    ? parkingSpaces.filter((p) => p.category === selectedFilter)
    : parkingSpaces;

  const handleFilterPress = (category) => {
    setSelectedFilter(selectedFilter === category ? null : category);
  };

  const handleSearchSubmit = async () => {
    const query = searchQuery.trim();
    if (!query) return;
    try {
      setSearching(true);
      const results = await Location.geocodeAsync(query);
      if (results && results.length > 0) {
        const { latitude, longitude } = results[0];
        const nextRegion = {
          latitude,
          longitude,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        };
        setMapRegion(nextRegion);
        if (mapRef.current) {
          mapRef.current.animateToRegion(nextRegion, 600);
        }
      }
    } catch (e) {
      // silently ignore for now or show a toast in future
    } finally {
      setSearching(false);
    }
  };

  // Fetch facilities from backend when location, map position or filter changes
  useEffect(() => {
    const load = async () => {
      try {
        const lat = userLocation?.lat ?? mapRegion.latitude;
        const lng = userLocation?.lng ?? mapRegion.longitude;
        const data = await fetchNearbyFacilities({ lat, lng, radiusKm: 5, category: selectedFilter || undefined });
        // Always set the received array, even if it's empty, so UI reflects the filter
        if (Array.isArray(data)) {
          setParkingSpaces(data);
        }
      } catch (e) {
        // keep mock if API not available
      }
    };
    load();
  }, [userLocation, selectedFilter, mapRegion.latitude, mapRegion.longitude]);

  const renderFilterButton = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.filterButton,
        selectedFilter === item.category && styles.filterButtonActive,
      ]}
      onPress={() => handleFilterPress(item.category)}
    >
      <MaterialCommunityIcons
        name={item.icon}
        size={20}
        color={selectedFilter === item.category ? '#ffffff' : '#3498db'}
      />
      <Text
        style={[
          styles.filterButtonText,
          selectedFilter === item.category && styles.filterButtonTextActive,
        ]}
      >
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const renderParkingItem = ({ item }) => (
    <View style={styles.parkingCard}>
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.parkingName}>{item.name}</Text>
          <View style={styles.ratingRow}>
            <MaterialCommunityIcons name="star" size={14} color="#f39c12" />
            <Text style={styles.rating}>{item.rating}</Text>
            <Text style={styles.distance}>• {item.distance}</Text>
          </View>
        </View>
        <Text style={styles.priceTag}>₹{item.price}/hr</Text>
      </View>

      <View style={styles.slotInfo}>
        <View style={styles.slotColumn}>
          <Text style={styles.slotLabel}>Total Slots</Text>
          <Text style={styles.slotNumber}>{item.totalSlots}</Text>
        </View>
        <View style={styles.slotDivider} />
        <View style={styles.slotColumn}>
          <Text style={styles.slotLabel}>Available</Text>
          <Text style={[styles.slotNumber, { color: '#27ae60' }]}>
            {item.availableSlots}
          </Text>
        </View>
        <View style={styles.slotDivider} />
        <View style={styles.slotColumn}>
          <Text style={styles.slotLabel}>Occupied</Text>
          <Text style={[styles.slotNumber, { color: '#e74c3c' }]}>
            {item.totalSlots - item.availableSlots}
          </Text>
        </View>
      </View>

      <TouchableOpacity style={styles.viewAndBookButton} onPress={() => navigation.navigate('BookingDetails', { facility: item })}>
        <Text style={styles.viewAndBookText}>VIEW AND BOOK</Text>
        <MaterialCommunityIcons
          name="arrow-right"
          size={18}
          color="#ffffff"
          style={{ marginLeft: 8 }}
        />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Find the most suitable parking for you</Text>
        <View style={styles.searchRow}>
          <MaterialCommunityIcons name="magnify" size={20} color="#7f8c8d" style={{ marginRight: 6 }} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search area, city, landmark..."
            placeholderTextColor="#95a5a6"
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
            onSubmitEditing={handleSearchSubmit}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <TouchableOpacity style={styles.searchBtn} onPress={handleSearchSubmit} disabled={searching}>
            {searching ? (
              <ActivityIndicator size="small" color="#ffffff" />
            ) : (
              <MaterialCommunityIcons name="arrow-right" size={18} color="#ffffff" />
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Map View */}
      <View style={styles.mapContainer}>
        <MapView
          ref={mapRef}
          style={styles.map}
          provider={PROVIDER_GOOGLE}
          region={mapRegion}
          onRegionChangeComplete={setMapRegion}
          showsUserLocation={hasLocationPermission}
          showsMyLocationButton
          showsCompass
        >
          {filteredParkingSpaces.map((space) => (
            <Marker
              key={space.id}
              coordinate={{ latitude: space.latitude, longitude: space.longitude }}
              title={space.name}
              description={`${space.availableSlots} available slots`}
            />
          ))}
        </MapView>

        {/* Filter Buttons Overlay */}
        <View style={styles.filterOverlay}>
          <FlatList
            data={FILTERS}
            renderItem={renderFilterButton}
            keyExtractor={(item) => item.category}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterListContent}
          />
        </View>
      </View>

      {/* Listings Section */}
      <View style={styles.listingsContainer}>
        <Text style={styles.listingsTitle}>Available Parking Spaces</Text>
        <FlatList
          data={filteredParkingSpaces}
          renderItem={renderParkingItem}
          keyExtractor={(item) => item.id.toString()}
          scrollEnabled={true}
          nestedScrollEnabled={true}
          style={styles.listingsList}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  welcomeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f4f6f7',
    borderWidth: 1,
    borderColor: '#ecf0f1',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#2c3e50',
  },
  searchBtn: {
    marginLeft: 8,
    backgroundColor: '#3498db',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
  },
  mapContainer: {
    height: height * 0.35,
    position: 'relative',
  },
  map: {
    flex: 1,
  },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: '#e8f4f8',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  mapPlaceholderText: {
    fontSize: 32,
    marginBottom: 8,
  },
  mapPlaceholderSubtext: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  filterOverlay: {
    position: 'absolute',
    top: 12,
    left: 0,
    right: 0,
    paddingHorizontal: 8,
  },
  filterListContent: {
    paddingHorizontal: 8,
    gap: 8,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1.5,
    borderColor: '#3498db',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
    gap: 6,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  filterButtonActive: {
    backgroundColor: '#3498db',
    borderColor: '#3498db',
  },
  filterButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#3498db',
  },
  filterButtonTextActive: {
    color: '#ffffff',
  },
  listingsContainer: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 12,
  },
  listingsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 12,
    marginLeft: 4,
  },
  listingsList: {
    flex: 1,
  },
  parkingCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  parkingName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2c3e50',
  },
  distance: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  priceTag: {
    fontSize: 14,
    fontWeight: '700',
    color: '#27ae60',
  },
  slotInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginBottom: 12,
  },
  slotColumn: {
    flex: 1,
    alignItems: 'center',
  },
  slotDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#ecf0f1',
  },
  slotLabel: {
    fontSize: 11,
    color: '#7f8c8d',
    fontWeight: '500',
    marginBottom: 4,
  },
  slotNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c3e50',
  },
  viewAndBookButton: {
    backgroundColor: '#3498db',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 11,
    borderRadius: 8,
  },
  viewAndBookText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: 0.3,
  },
});
