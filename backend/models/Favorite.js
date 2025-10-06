const mongoose = require('mongoose');

const FavoriteSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    name: { type: String, required: true },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    notes: { type: String },
    source: { type: String, enum: ['custom', 'opentripmap', 'google', 'other'], default: 'custom' },
    sourceId: { type: String },
    tags: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Favorite', FavoriteSchema);
