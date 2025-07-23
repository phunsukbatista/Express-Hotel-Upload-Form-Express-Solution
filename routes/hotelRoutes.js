const express = require('express');
const router = express.Router();
const hotelController = require('../controllers/hotelController');

// POST route to handle the form submission
router.post('/hotels', hotelController.createHotel);

// Get all hotels with filtering, sorting, and pagination options
router.get('/hotels', hotelController.getAllHotels);

module.exports = router;
