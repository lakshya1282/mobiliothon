import axios from 'axios';

const API_BASE = process.env.EXPO_PUBLIC_API_BASE || 'http://localhost:4000';

export const api = axios.create({ baseURL: API_BASE });

export async function login({ email, password, location }) {
  const res = await api.post('/api/auth/login', { email, password, location });
  return res.data; // { token, user }
}

export async function fetchNearbyFacilities({ lat, lng, radiusKm = 5, category }) {
  const params = { lat, lng, radiusKm };
  if (category) params.category = category;
  const res = await api.get('/api/facilities/near', { params });
  return res.data;
}

export async function createBooking({ token, facilityId, start, end, vehicle, amount }) {
  const res = await api.post(
    '/api/bookings',
    { facilityId, start, end, vehicle, amount },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
}
