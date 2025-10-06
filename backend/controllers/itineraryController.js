const Itinerary = require('../models/Itinerary');
const { routeBetweenPoints } = require('../services/routing');

function toPoint(p) {
  return { latitude: Number(p.latitude), longitude: Number(p.longitude) };
}

async function greedyItinerary({ origin, candidates, dailyMinutes = 480, mode = 'driving' }) {
  const dayBudgetSec = dailyMinutes * 60;
  const visited = new Set();
  const items = [];
  const routes = [];
  let current = origin;
  let currentDay = 1;
  let remainingSec = dayBudgetSec;

  while (visited.size < candidates.length) {
    let bestIdx = -1;
    let bestDuration = Infinity;
    let bestRoute = null;
    for (let i = 0; i < candidates.length; i++) {
      if (visited.has(i)) continue;
      const candidate = candidates[i];
      const r = await routeBetweenPoints({ origin: current, destination: toPoint(candidate), mode });
      if (r.durationSec !== undefined && r.durationSec < bestDuration) {
        bestDuration = r.durationSec;
        bestIdx = i;
        bestRoute = r;
      }
    }
    if (bestIdx === -1) break;
    if (bestDuration > remainingSec) {
      currentDay += 1;
      remainingSec = dayBudgetSec;
      continue;
    }
    // travel to best
    const chosen = candidates[bestIdx];
    routes.push({ geojsonLine: bestRoute.geojson, mode, durationSec: bestRoute.durationSec, distanceM: bestRoute.distanceM });
    items.push({
      placeId: chosen.placeId || undefined,
      customPlace: chosen.placeId ? undefined : { name: chosen.name, latitude: chosen.latitude, longitude: chosen.longitude },
      day: currentDay,
      order: items.length + 1,
    });
    remainingSec -= bestDuration + 1800; // include simple 30 min visit time
    current = toPoint(chosen);
    visited.add(bestIdx);
  }
  return { items, routes };
}

exports.generate = async (req, res) => {
  try {
    const { title = 'Itinerary', originLat, originLon, candidates = [], dailyMinutes = 480, mode = 'driving' } = req.body;
    if (!originLat || !originLon) return res.status(400).json({ msg: 'Missing origin' });
    const origin = { latitude: Number(originLat), longitude: Number(originLon) };
    const result = await greedyItinerary({ origin, candidates, dailyMinutes, mode });
    const itinerary = await Itinerary.create({ userId: req.user.id, title, items: result.items, routes: result.routes });
    res.status(201).json(itinerary);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Failed to generate itinerary' });
  }
};

exports.list = async (req, res) => {
  try {
    const list = await Itinerary.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Failed to list itineraries' });
  }
};

exports.get = async (req, res) => {
  try {
    const one = await Itinerary.findOne({ _id: req.params.id, userId: req.user.id });
    if (!one) return res.status(404).json({ msg: 'Not found' });
    res.json(one);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Failed to get itinerary' });
  }
};
