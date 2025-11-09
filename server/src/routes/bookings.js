import express from 'express';
import { authRequired } from '../middleware/auth.js';
import Booking from '../models/Booking.js';
import Facility from '../models/Facility.js';

const router = express.Router();

router.get('/me', authRequired, async (req, res) => {
  const list = await Booking.find({ userId: req.user.id }).sort({ createdAt: -1 }).lean();
  return res.json(list);
});

router.post('/', authRequired, async (req, res) => {
  try {
    const { facilityId, start, end, vehicle, amount } = req.body;
    const fac = await Facility.findById(facilityId);
    if (!fac) return res.status(404).json({ error: 'Facility not found' });
    if (fac.availableSlots <= 0) return res.status(400).json({ error: 'No available slots' });

    const booking = await Booking.create({
      userId: req.user.id,
      facilityId,
      start,
      end,
      vehicle,
      amount,
      qrData: JSON.stringify({ facilityId, userId: req.user.id, start, end }),
    });

    // naive slot decrement
    fac.availableSlots = Math.max(0, (fac.availableSlots || 0) - 1);
    await fac.save();

    return res.json(booking);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

export default router;
