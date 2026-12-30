const Crop = require('../models/Crop');

const getCrops = async (req, res, next) => {
  try {
    const { search, category, season } = req.query;
    const query = {};

    if (category && category !== 'All') {
      query.category = category;
    }
    if (season && season !== 'All') {
      query.season = season;
    }
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [
        { nameEn: regex },
        { nameKn: regex },
        { 'soilRequirements.en': regex },
        { 'soilRequirements.kn': regex },
        { suitableDistricts: regex },
      ];
    }

    const crops = await Crop.find(query).sort({ nameEn: 1 });
    res.json({
      success: true,
      count: crops.length,
      data: crops,
    });
  } catch (error) {
    next(error);
  }
};

const getCropById = async (req, res, next) => {
  try {
    const crop = await Crop.findById(req.params.id);
    if (!crop) {
      return res.status(404).json({ success: false, message: 'Crop not found.' });
    }
    res.json({ success: true, data: crop });
  } catch (error) {
    next(error);
  }
};

const createCrop = async (req, res, next) => {
  try {
    const crop = await Crop.create({
      ...req.body,
      createdBy: req.user._id,
    });
    res.status(201).json({
      success: true,
      message: 'Crop added successfully.',
      data: crop,
    });
  } catch (error) {
    next(error);
  }
};

const updateCrop = async (req, res, next) => {
  try {
    const crop = await Crop.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!crop) {
      return res.status(404).json({ success: false, message: 'Crop not found.' });
    }
    res.json({
      success: true,
      message: 'Crop updated successfully.',
      data: crop,
    });
  } catch (error) {
    next(error);
  }
};

const deleteCrop = async (req, res, next) => {
  try {
    const crop = await Crop.findByIdAndDelete(req.params.id);
    if (!crop) {
      return res.status(404).json({ success: false, message: 'Crop not found.' });
    }
    res.json({
      success: true,
      message: 'Crop deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getCrops, getCropById, createCrop, updateCrop, deleteCrop };
