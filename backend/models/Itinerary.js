const mongoose = require('mongoose');

const ItineraryItemSchema = new mongoose.Schema(
  {
    placeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Place' },
    customPlace: {
      name: String,
      latitude: Number,
      longitude: Number,
    },
    day: { type: Number, required: true },
    order: { type: Number, required: true },
    arrivalTime: { type: Date },
    leaveTime: { type: Date },
  },
  { _id: false }
);

const RouteSchema = new mongoose.Schema(
  {
    geojsonLine: { type: Object, required: true },
    mode: { type: String, enum: ['driving', 'walking', 'cycling', 'hiking', 'transit'] },
    durationSec: { type: Number },
    distanceM: { type: Number },
  },
  { _id: false }
);

const ItinerarySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true },
    items: [ItineraryItemSchema],
    routes: [RouteSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Itinerary', ItinerarySchema);
