const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getRoute } = require('../controllers/routeController');

router.get('/', auth, getRoute);

module.exports = router;
