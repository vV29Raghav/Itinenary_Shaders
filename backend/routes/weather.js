const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getForecast } = require('../controllers/weatherController');

router.get('/forecast', auth, getForecast);

module.exports = router;
