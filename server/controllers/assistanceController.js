const AssistanceRequest = require('../models/AssistanceRequest');

const createRequest = async (req, res, next) => {
  try {
    const { category, crop, cropNameOther, subject, description, priority } = req.body;

    const request = await AssistanceRequest.create({
      farmer: req.user._id,
      category,
      crop: crop || null,
      cropNameOther: cropNameOther || '',
      subject,
      description,
      priority: priority || 'Medium',
    });

    await request.populate([
      { path: 'crop', select: 'nameEn nameKn category' },
      { path: 'farmer', select: 'name email phone district village' },
    ]);

    res.status(201).json({
      success: true,
      message: 'Assistance request submitted successfully.',
      data: request,
    });
  } catch (error) {
    next(error);
  }
};

const getMyRequests = async (req, res, next) => {
  try {
    const { status } = req.query;
    const query = { farmer: req.user._id };
    if (status && status !== 'All') query.status = status;

    const requests = await AssistanceRequest.find(query)
      .populate('crop', 'nameEn nameKn category')
      .populate('respondedBy', 'name')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: requests.length,
      data: requests,
    });
  } catch (error) {
    next(error);
  }
};

const getAllRequests = async (req, res, next) => {
  try {
    const { status, category, search } = req.query;
    const query = {};
    if (status && status !== 'All') query.status = status;
    if (category && category !== 'All') query.category = category;
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [{ subject: regex }, { description: regex }, { cropNameOther: regex }];
    }

    const requests = await AssistanceRequest.find(query)
      .populate('farmer', 'name email phone village taluk district')
      .populate('crop', 'nameEn nameKn category')
      .populate('respondedBy', 'name')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: requests.length,
      data: requests,
    });
  } catch (error) {
    next(error);
  }
};

const respondToRequest = async (req, res, next) => {
  try {
    const { status, adminResponse } = req.body;
    const request = await AssistanceRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Assistance request not found.',
      });
    }

    if (status) request.status = status;
    if (adminResponse !== undefined) {
      request.adminResponse = adminResponse;
      request.respondedBy = req.user._id;
      request.respondedAt = new Date();
    }

    await request.save();
    await request.populate([
      { path: 'farmer', select: 'name email phone village taluk district' },
      { path: 'crop', select: 'nameEn nameKn category' },
      { path: 'respondedBy', select: 'name' },
    ]);

    res.json({
      success: true,
      message: 'Assistance request updated successfully.',
      data: request,
    });
  } catch (error) {
    next(error);
  }
};

const deleteRequest = async (req, res, next) => {
  try {
    const request = await AssistanceRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ success: false, message: 'Assistance request not found.' });
    }

    const isOwner = request.farmer.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this request.' });
    }

    await request.deleteOne();
    res.json({ success: true, message: 'Assistance request deleted.' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createRequest,
  getMyRequests,
  getAllRequests,
  respondToRequest,
  deleteRequest,
};
