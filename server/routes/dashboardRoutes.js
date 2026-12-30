const express = require('express');
const { getFarmerDashboard, getAdminDashboard } = require('../controllers/dashboardController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/farmer', protect, authorize('farmer'), getFarmerDashboard);
router.get('/admin', protect, authorize('admin'), getAdminDashboard);

module.exports = router;
