const { routeBetweenPoints } = require('../services/routing');

exports.getRoute = async (req, res) => {
  try {
    const { originLat, originLon, destLat, destLon, mode = 'driving' } = req.query;
    if (!originLat || !originLon || !destLat || !destLon) {
      return res.status(400).json({ msg: 'Missing coordinates' });
    }
    const result = await routeBetweenPoints({
      origin: { latitude: Number(originLat), longitude: Number(originLon) },
      destination: { latitude: Number(destLat), longitude: Number(destLon) },
      mode,
    });
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Failed to fetch route' });
  }
};
