const express = require('express');
const { body } = require('express-validator');
const {
  createComplaint,
  getMyComplaints,
  getAllComplaints,
  updateComplaintStatus,
  deleteComplaint,
} = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

router.use(protect);

router.post(
  '/',
  authorize('farmer'),
  [
    body('category')
      .isIn(['Crop Damage', 'Irrigation Problems', 'Fertilizer Availability', 'Seed Quality'])
      .withMessage('Please select a valid complaint category.'),
    body('title').trim().isLength({ min: 3, max: 150 }).withMessage('Title must be between 3 and 150 characters.'),
    body('description').trim().isLength({ min: 10, max: 2000 }).withMessage('Description must be at least 10 characters.'),
    body('urgency').optional().isIn(['Low', 'Medium', 'High', 'Critical']).withMessage('Invalid urgency level.'),
    validate,
  ],
  createComplaint
);

router.get('/my', authorize('farmer'), getMyComplaints);
router.get('/', authorize('admin'), getAllComplaints);

router.put(
  '/:id/status',
  authorize('admin'),
  [
    body('status')
      .optional()
      .isIn(['Submitted', 'Under Review', 'In Progress', 'Resolved', 'Rejected'])
      .withMessage('Invalid complaint status.'),
    body('resolutionNotes').optional().trim().isLength({ max: 2000 }).withMessage('Notes too long.'),
    validate,
  ],
  updateComplaintStatus
);

router.delete('/:id', deleteComplaint);

module.exports = router;
