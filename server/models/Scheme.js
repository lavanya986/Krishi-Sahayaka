const mongoose = require('mongoose');

const bilingualTextSchema = new mongoose.Schema(
  {
    en: { type: String, required: true, trim: true },
    kn: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const schemeSchema = new mongoose.Schema(
  {
    name: {
      type: bilingualTextSchema,
      required: true,
    },
    shortCode: {
      type: String,
      trim: true,
      default: '',
    },
    category: {
      type: String,
      enum: ['Income Support', 'Crop Insurance', 'Credit & Loan', 'Irrigation', 'Soil Health', 'Seeds & Inputs', 'Other'],
      default: 'Other',
    },
    level: {
      type: String,
      enum: ['Central Government', 'Karnataka State'],
      default: 'Central Government',
    },
    description: {
      type: bilingualTextSchema,
      required: true,
    },
    eligibility: {
      type: bilingualTextSchema,
      required: true,
    },
    benefits: {
      type: bilingualTextSchema,
      required: true,
    },
    requiredDocuments: {
      en: { type: [String], default: [] },
      kn: { type: [String], default: [] },
    },
    officialWebsite: {
      type: String,
      required: [true, 'Official website URL is required'],
      trim: true,
      match: [/^https?:\/\/.+/, 'Official website must be a valid http/https URL'],
    },
    isVerifiedOfficial: {
      type: Boolean,
      default: true,
    },
    lastVerifiedDate: {
      type: String,
      trim: true,
      default: '',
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

module.exports = mongoose.model('Scheme', schemeSchema);
