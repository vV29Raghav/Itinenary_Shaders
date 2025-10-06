const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { generate, list, get } = require('../controllers/itineraryController');

router.post('/generate', auth, generate);
router.get('/', auth, list);
router.get('/:id', auth, get);

module.exports = router;
