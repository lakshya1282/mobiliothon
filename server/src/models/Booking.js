import mongoose from 'mongoose';

const BookingSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    facilityId: { type: mongoose.Schema.Types.ObjectId, ref: 'Facility', required: true },
    start: { type: Date, required: true },
    end: { type: Date, required: true },
    vehicle: { plate: String, type: String },
    amount: { type: Number, default: 0 },
    status: { type: String, enum: ['active','completed','cancelled'], default: 'active' },
    qrData: String,
  },
  { timestamps: true }
);

export default mongoose.model('Booking', BookingSchema);
