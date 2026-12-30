const express = require('express');
const { getAllFarmers } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/farmers', protect, authorize('admin'), getAllFarmers);

module.exports = router;
