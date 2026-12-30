const express = require('express');
const { body } = require('express-validator');
const {
  createRequest,
  getMyRequests,
  getAllRequests,
  respondToRequest,
  deleteRequest,
} = require('../controllers/assistanceController');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

router.use(protect);

router.post(
  '/',
  authorize('farmer'),
  [
    body('category').notEmpty().withMessage('Assistance category is required.'),
    body('subject').trim().isLength({ min: 3, max: 150 }).withMessage('Subject must be between 3 and 150 characters.'),
    body('description').trim().isLength({ min: 10, max: 2000 }).withMessage('Description must be at least 10 characters.'),
    validate,
  ],
  createRequest
);

router.get('/my', authorize('farmer'), getMyRequests);
router.get('/', authorize('admin'), getAllRequests);

router.put(
  '/:id/respond',
  authorize('admin'),
  [
    body('status').optional().isIn(['Pending', 'In Progress', 'Resolved', 'Closed']).withMessage('Invalid status.'),
    body('adminResponse').optional().trim().isLength({ max: 2000 }).withMessage('Response too long.'),
    validate,
  ],
  respondToRequest
);

router.delete('/:id', deleteRequest);

module.exports = router;
