import mongoose from 'mongoose';

const VehicleSchema = new mongoose.Schema({
  plate: String,
  type: { type: String, enum: ['car', 'bike', 'two_wheeler', 'ev'], default: 'car' },
});

const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true, required: true },
    passwordHash: String,
    role: { type: String, enum: ['user', 'provider', 'staff'], default: 'user' },
    vehicles: [VehicleSchema],
    lastLoginLocation: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], default: [0, 0] }, // [lng, lat]
    },
  },
  { timestamps: true }
);

UserSchema.index({ lastLoginLocation: '2dsphere' });

export default mongoose.model('User', UserSchema);
