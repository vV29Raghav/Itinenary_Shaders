const axios = require('axios');

// Simple country advisory via public API for MVP
// https://www.travel-advisory.info/api

exports.getAdvisory = async (req, res) => {
  try {
    const { country } = req.query; // ISO2 preferred
    if (!country) return res.status(400).json({ msg: 'Missing country code' });
    const iso2 = String(country).toUpperCase();
    const url = `https://www.travel-advisory.info/api?countrycode=${encodeURIComponent(iso2)}`;
    const { data } = await axios.get(url);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Failed to fetch advisory' });
  }
};
