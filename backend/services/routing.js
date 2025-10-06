const axios = require('axios');

function requireEnv(name) {
  const val = process.env[name];
  if (!val) throw new Error(`${name} is not set`);
  return val;
}

const ORS_BASE = 'https://api.openrouteservice.org/v2/directions';

const profileMap = {
  driving: 'driving-car',
  walking: 'foot-walking',
  cycling: 'cycling-regular',
  hiking: 'foot-hiking',
};

async function routeBetweenPoints({ origin, destination, mode = 'driving' }) {
  const apiKey = requireEnv('ORS_API_KEY');
  const profile = profileMap[mode] || profileMap.driving;
  const url = `${ORS_BASE}/${profile}/geojson`;
  const body = {
    coordinates: [
      [origin.longitude, origin.latitude],
      [destination.longitude, destination.latitude],
    ],
  };
  const { data } = await axios.post(url, body, {
    headers: {
      Authorization: apiKey,
      'Content-Type': 'application/json',
    },
  });
  const feature = data.features && data.features[0];
  const summary = feature?.properties?.summary || {};
  return {
    geojson: feature?.geometry,
    distanceM: summary.distance ? Math.round(summary.distance) : undefined,
    durationSec: summary.duration ? Math.round(summary.duration) : undefined,
    properties: feature?.properties,
  };
}

module.exports = { routeBetweenPoints };
