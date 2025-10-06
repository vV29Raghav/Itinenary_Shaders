const axios = require('axios');

function requireEnv(name) {
  const val = process.env[name];
  if (!val) throw new Error(`${name} is not set`);
  return val;
}

exports.getForecast = async (req, res) => {
  try {
    const { lat, lon } = req.query;
    if (!lat || !lon) return res.status(400).json({ msg: 'Missing coordinates' });
    const apiKey = requireEnv('OPENWEATHER_API_KEY');
    const url = 'https://api.openweathermap.org/data/2.5/forecast';
    const { data } = await axios.get(url, {
      params: { lat, lon, appid: apiKey, units: 'metric' },
    });
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Failed to fetch forecast' });
  }
};
