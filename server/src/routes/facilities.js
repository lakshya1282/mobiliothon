import express from 'express';
import Facility from '../models/Facility.js';

const router = express.Router();

// GET /api/facilities/near?lat=..&lng=..&radiusKm=..&category=..
router.get('/near', async (req, res) => {
  try {
    const { lat, lng, radiusKm = 5, category } = req.query;
    if (!lat || !lng) return res.status(400).json({ error: 'lat & lng required' });
    const meters = Number(radiusKm) * 1000;

    const match = {};
    if (category) match.category = category;

    const docs = await Facility.aggregate([
      {
        $geoNear: {
          near: { type: 'Point', coordinates: [Number(lng), Number(lat)] },
          distanceField: 'dist',
          spherical: true,
          maxDistance: meters,
        },
      },
      { $match: match },
      { $limit: 100 },
    ]);

    const mapped = docs.map((d) => ({
      id: d._id,
      name: d.name,
      latitude: d.location.coordinates[1],
      longitude: d.location.coordinates[0],
      totalSlots: d.totalSlots,
      availableSlots: d.availableSlots,
      price: d.price,
      category: d.category,
      rating: d.rating,
      address: d.address,
      distanceMeters: d.dist,
    }));

    return res.json(mapped);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

// Basic list with optional category
router.get('/', async (req, res) => {
  const { category } = req.query;
  const where = category ? { category } : {};
  const list = await Facility.find(where).limit(200).lean();
  return res.json(list);
});

export default router;
