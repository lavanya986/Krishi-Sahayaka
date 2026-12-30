const mongoose = require('mongoose');

const bilingualTextSchema = new mongoose.Schema(
  {
    en: { type: String, required: true, trim: true },
    kn: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const cropSchema = new mongoose.Schema(
  {
    nameEn: {
      type: String,
      required: [true, 'Crop name in English is required'],
      trim: true,
    },
    nameKn: {
      type: String,
      required: [true, 'Crop name in Kannada is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Crop category is required'],
      enum: ['Cereal', 'Pulse', 'Oilseed', 'Commercial', 'Horticulture', 'Spice', 'Millet'],
    },
    season: {
      type: String,
      enum: ['Kharif', 'Rabi', 'Zaid', 'Year-round'],
      default: 'Kharif',
    },
    soilRequirements: {
      type: bilingualTextSchema,
      required: true,
    },
    climateRequirements: {
      type: bilingualTextSchema,
      required: true,
    },
    waterRequirements: {
      type: bilingualTextSchema,
      required: true,
    },
    cultivationInfo: {
      type: bilingualTextSchema,
      required: true,
    },
    harvestingInfo: {
      type: bilingualTextSchema,
      required: true,
    },
    fertilizerTips: {
      en: { type: String, trim: true, default: '' },
      kn: { type: String, trim: true, default: '' },
    },
    durationDays: {
      type: String,
      trim: true,
      default: '',
    },
    suitableDistricts: {
      type: [String],
      default: [],
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

cropSchema.index({ nameEn: 'text', nameKn: 'text', category: 1 });

module.exports = mongoose.model('Crop', cropSchema);
