const mongoose = require('mongoose');

const assistanceRequestSchema = new mongoose.Schema(
  {
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    category: {
      type: String,
      required: [true, 'Assistance category is required'],
      enum: [
        'Crop Disease & Pest Control',
        'Soil & Fertilizer Guidance',
        'Seed Selection',
        'Irrigation Advice',
        'Market & Storage Support',
        'Scheme Application Help',
        'General Farming Query',
      ],
    },
    crop: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Crop',
      default: null,
    },
    cropNameOther: {
      type: String,
      trim: true,
      default: '',
    },
    subject: {
      type: String,
      required: [true, 'Subject is required'],
      trim: true,
      maxlength: [150, 'Subject cannot exceed 150 characters'],
    },
    description: {
      type: String,
      required: [true, 'Problem description is required'],
      trim: true,
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Resolved', 'Closed'],
      default: 'Pending',
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      default: 'Medium',
    },
    adminResponse: {
      type: String,
      trim: true,
      default: '',
    },
    respondedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    respondedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

assistanceRequestSchema.index({ farmer: 1, status: 1, createdAt: -1 });

module.exports = mongoose.model('AssistanceRequest', assistanceRequestSchema);
