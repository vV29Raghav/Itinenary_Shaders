const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  searchPOIs,
  getPOIDetails,
  listFavorites,
  createFavorite,
  deleteFavorite,
} = require('../controllers/placesController');

router.get('/pois', auth, searchPOIs);
router.get('/pois/:xid', auth, getPOIDetails);

router.get('/favorites', auth, listFavorites);
router.post('/favorites', auth, createFavorite);
router.delete('/favorites/:id', auth, deleteFavorite);

module.exports = router;
