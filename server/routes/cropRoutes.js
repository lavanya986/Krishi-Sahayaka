const express = require('express');
const { body } = require('express-validator');
const {
  getCrops,
  getCropById,
  createCrop,
  updateCrop,
  deleteCrop,
} = require('../controllers/cropController');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

const cropValidation = [
  body('nameEn').trim().notEmpty().withMessage('English crop name is required.'),
  body('nameKn').trim().notEmpty().withMessage('Kannada crop name is required.'),
  body('category')
    .isIn(['Cereal', 'Pulse', 'Oilseed', 'Commercial', 'Horticulture', 'Spice', 'Millet'])
    .withMessage('Invalid crop category.'),
  body('soilRequirements.en').trim().notEmpty().withMessage('Soil requirements (English) required.'),
  body('soilRequirements.kn').trim().notEmpty().withMessage('Soil requirements (Kannada) required.'),
  body('climateRequirements.en').trim().notEmpty().withMessage('Climate requirements (English) required.'),
  body('climateRequirements.kn').trim().notEmpty().withMessage('Climate requirements (Kannada) required.'),
  body('waterRequirements.en').trim().notEmpty().withMessage('Water requirements (English) required.'),
  body('waterRequirements.kn').trim().notEmpty().withMessage('Water requirements (Kannada) required.'),
  body('cultivationInfo.en').trim().notEmpty().withMessage('Cultivation info (English) required.'),
  body('cultivationInfo.kn').trim().notEmpty().withMessage('Cultivation info (Kannada) required.'),
  body('harvestingInfo.en').trim().notEmpty().withMessage('Harvesting info (English) required.'),
  body('harvestingInfo.kn').trim().notEmpty().withMessage('Harvesting info (Kannada) required.'),
  validate,
];

router.get('/', getCrops);
router.get('/:id', getCropById);
router.post('/', protect, authorize('admin'), cropValidation, createCrop);
router.put('/:id', protect, authorize('admin'), updateCrop);
router.delete('/:id', protect, authorize('admin'), deleteCrop);

module.exports = router;
