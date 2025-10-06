const axios = require('axios');
const Favorite = require('../models/Favorite');

const OPENTRIPMAP_BASE = 'https://api.opentripmap.com/0.1/en/places';

function requireEnv(name) {
  const val = process.env[name];
  if (!val) throw new Error(`${name} is not set`);
  return val;
}

exports.searchPOIs = async (req, res) => {
  try {
    const { lat, lon, radius = 5000, kinds = 'sights', limit = 50 } = req.query;
    const apiKey = requireEnv('OPENTRIPMAP_API_KEY');
    const url = `${OPENTRIPMAP_BASE}/radius`;
    const { data } = await axios.get(url, {
      params: { radius, lon, lat, kinds, apikey: apiKey, limit },
    });
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Failed to fetch POIs' });
  }
};

exports.getPOIDetails = async (req, res) => {
  try {
    const { xid } = req.params;
    const apiKey = requireEnv('OPENTRIPMAP_API_KEY');
    const url = `${OPENTRIPMAP_BASE}/xid/${encodeURIComponent(xid)}`;
    const { data } = await axios.get(url, { params: { apikey: apiKey } });
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Failed to fetch POI details' });
  }
};

exports.listFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(favorites);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Failed to list favorites' });
  }
};

exports.createFavorite = async (req, res) => {
  try {
    const { name, latitude, longitude, notes, source = 'custom', sourceId, tags = [] } = req.body;
    const fav = await Favorite.create({
      userId: req.user.id,
      name,
      latitude,
      longitude,
      notes,
      source,
      sourceId,
      tags,
    });
    res.status(201).json(fav);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Failed to create favorite' });
  }
};

exports.deleteFavorite = async (req, res) => {
  try {
    const { id } = req.params;
    const fav = await Favorite.findOneAndDelete({ _id: id, userId: req.user.id });
    if (!fav) return res.status(404).json({ msg: 'Favorite not found' });
    res.json({ msg: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Failed to delete favorite' });
  }
};
