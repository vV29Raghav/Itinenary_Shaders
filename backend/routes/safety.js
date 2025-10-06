const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getAdvisory } = require('../controllers/safetyController');

router.get('/advisory', auth, getAdvisory);

module.exports = router;
