const Scheme = require('../models/Scheme');

const getSchemes = async (req, res, next) => {
  try {
    const { search, category, level } = req.query;
    const query = {};

    if (category && category !== 'All') {
      query.category = category;
    }
    if (level && level !== 'All') {
      query.level = level;
    }
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [
        { 'name.en': regex },
        { 'name.kn': regex },
        { shortCode: regex },
        { 'description.en': regex },
        { 'description.kn': regex },
      ];
    }

    const schemes = await Scheme.find(query).sort({ level: 1, 'name.en': 1 });
    res.json({
      success: true,
      count: schemes.length,
      data: schemes,
    });
  } catch (error) {
    next(error);
  }
};

const getSchemeById = async (req, res, next) => {
  try {
    const scheme = await Scheme.findById(req.params.id);
    if (!scheme) {
      return res.status(404).json({ success: false, message: 'Scheme not found.' });
    }
    res.json({ success: true, data: scheme });
  } catch (error) {
    next(error);
  }
};

const createScheme = async (req, res, next) => {
  try {
    const scheme = await Scheme.create({
      ...req.body,
      createdBy: req.user._id,
    });
    res.status(201).json({
      success: true,
      message: 'Government scheme added successfully.',
      data: scheme,
    });
  } catch (error) {
    next(error);
  }
};

const updateScheme = async (req, res, next) => {
  try {
    const scheme = await Scheme.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!scheme) {
      return res.status(404).json({ success: false, message: 'Scheme not found.' });
    }
    res.json({
      success: true,
      message: 'Government scheme updated successfully.',
      data: scheme,
    });
  } catch (error) {
    next(error);
  }
};

const deleteScheme = async (req, res, next) => {
  try {
    const scheme = await Scheme.findByIdAndDelete(req.params.id);
    if (!scheme) {
      return res.status(404).json({ success: false, message: 'Scheme not found.' });
    }
    res.json({
      success: true,
      message: 'Government scheme deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getSchemes, getSchemeById, createScheme, updateScheme, deleteScheme };
