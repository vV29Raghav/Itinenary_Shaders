const express = require('express');
const router = express.Router();
const { signup } = require('../controllers/authController'); //here destructuring which taks function directly 
const { login } = require('../controllers/authController');

router.post('/signup', signup);
router.post('/login', login);

module.exports = router;
