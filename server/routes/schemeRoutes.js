const express = require('express');
const { body } = require('express-validator');
const {
  getSchemes,
  getSchemeById,
  createScheme,
  updateScheme,
  deleteScheme,
} = require('../controllers/schemeController');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

const schemeValidation = [
  body('name.en').trim().notEmpty().withMessage('Scheme name (English) is required.'),
  body('name.kn').trim().notEmpty().withMessage('Scheme name (Kannada) is required.'),
  body('description.en').trim().notEmpty().withMessage('Description (English) is required.'),
  body('description.kn').trim().notEmpty().withMessage('Description (Kannada) is required.'),
  body('eligibility.en').trim().notEmpty().withMessage('Eligibility (English) is required.'),
  body('eligibility.kn').trim().notEmpty().withMessage('Eligibility (Kannada) is required.'),
  body('benefits.en').trim().notEmpty().withMessage('Benefits (English) is required.'),
  body('benefits.kn').trim().notEmpty().withMessage('Benefits (Kannada) is required.'),
  body('officialWebsite').trim().isURL({ protocols: ['http', 'https'], require_protocol: true }).withMessage('Valid official website URL is required.'),
  validate,
];

router.get('/', getSchemes);
router.get('/:id', getSchemeById);
router.post('/', protect, authorize('admin'), schemeValidation, createScheme);
router.put('/:id', protect, authorize('admin'), updateScheme);
router.delete('/:id', protect, authorize('admin'), deleteScheme);

module.exports = router;
