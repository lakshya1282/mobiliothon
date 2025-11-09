import mongoose from 'mongoose';
import Facility from './models/Facility.js';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/parkingapp';

const data = [
  { name: 'Downtown Plaza Parking', category: 'shopping', address: 'Downtown', coords: [-74.006, 40.7128], totalSlots: 50, availableSlots: 12, price: 50, rating: 4.5 },
  { name: 'Mall Parking Garage', category: 'shopping', address: 'Midtown', coords: [-73.9855, 40.758], totalSlots: 200, availableSlots: 45, price: 80, rating: 4.2 },
  { name: 'Hospital Parking', category: 'hospitals', address: 'West', coords: [-73.9972, 40.7505], totalSlots: 100, availableSlots: 8, price: 30, rating: 3.8 },
  { name: 'Restaurant Zone', category: 'restro', address: 'East', coords: [-73.9776, 40.7614], totalSlots: 30, availableSlots: 5, price: 40, rating: 4.1 },
  { name: 'Gym Parking', category: 'gym', address: 'Uptown', coords: [-73.968, 40.7489], totalSlots: 60, availableSlots: 22, price: 20, rating: 4.0 },
];

async function run() {
  await mongoose.connect(MONGODB_URI);
  console.log('Seeding facilities...');
  await Facility.deleteMany({});
  await Facility.insertMany(
    data.map((d) => ({
      name: d.name,
      description: `${d.name} description`,
      address: d.address,
      category: d.category,
      location: { type: 'Point', coordinates: d.coords },
      totalSlots: d.totalSlots,
      availableSlots: d.availableSlots,
      price: d.price,
      rating: d.rating,
    }))
  );
  console.log('Done.');
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});