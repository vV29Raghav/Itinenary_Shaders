const mongoose = require('mongoose');

const PlaceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    source: { type: String, enum: ['opentripmap', 'google', 'custom', 'other'], required: true },
    sourceId: { type: String, index: true },
    category: { type: String },
    rating: { type: Number },
    details: { type: Object },
  },
  { timestamps: true }
);

PlaceSchema.index({ latitude: 1, longitude: 1 });

module.exports = mongoose.model('Place', PlaceSchema);
