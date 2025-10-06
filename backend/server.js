const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const placesRoutes = require('./routes/places');
const routeRoutes = require('./routes/route');
const itineraryRoutes = require('./routes/itineraries');
const weatherRoutes = require('./routes/weather');
const safetyRoutes = require('./routes/safety');
const auth = require('./middleware/auth');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/places', placesRoutes);
app.use('/api/route', routeRoutes);
app.use('/api/itineraries', itineraryRoutes);
app.use('/api/weather', weatherRoutes);
app.use('/api/safety', safetyRoutes);

const { MONGO_URI } = process.env;
if (MONGO_URI) {
  mongoose
    .connect(MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch((err) => console.log(err));
} else {
  console.warn('MONGO_URI not set; skipping MongoDB connection');
}

app.get('/', (req, res) => res.send('API is running'));
app.get('/api/protected', auth, (req, res) => {
  res.json({ msg: 'Welcome, user ' + req.user.id });
});





const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
