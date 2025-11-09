import mongoose from 'mongoose';

const FacilitySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: String,
    address: String,
    category: { type: String, enum: ['shopping','hospitals','restro','hotels','theatres','gym'], default: 'shopping' },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], index: '2dsphere', required: true }, // [lng, lat]
    },
    totalSlots: { type: Number, default: 0 },
    availableSlots: { type: Number, default: 0 },
    price: { type: Number, default: 10 },
    rating: { type: Number, default: 4.0 },
    providerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

FacilitySchema.index({ location: '2dsphere' });

export default mongoose.model('Facility', FacilitySchema);
