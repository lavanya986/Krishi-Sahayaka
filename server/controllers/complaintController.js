const Complaint = require('../models/Complaint');

const createComplaint = async (req, res, next) => {
  try {
    const { category, crop, cropNameOther, title, description, location, urgency } = req.body;

    const complaint = await Complaint.create({
      farmer: req.user._id,
      category,
      crop: crop || null,
      cropNameOther: cropNameOther || '',
      title,
      description,
      location: location || [req.user.village, req.user.taluk, req.user.district].filter(Boolean).join(', '),
      urgency: urgency || 'Medium',
    });

    await complaint.populate([
      { path: 'crop', select: 'nameEn nameKn category' },
      { path: 'farmer', select: 'name email phone district village' },
    ]);

    res.status(201).json({
      success: true,
      message: 'Complaint registered successfully.',
      data: complaint,
    });
  } catch (error) {
    next(error);
  }
};

const getMyComplaints = async (req, res, next) => {
  try {
    const { status, category } = req.query;
    const query = { farmer: req.user._id };
    if (status && status !== 'All') query.status = status;
    if (category && category !== 'All') query.category = category;

    const complaints = await Complaint.find(query)
      .populate('crop', 'nameEn nameKn category')
      .populate('handledBy', 'name')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: complaints.length,
      data: complaints,
    });
  } catch (error) {
    next(error);
  }
};

const getAllComplaints = async (req, res, next) => {
  try {
    const { status, category, search } = req.query;
    const query = {};
    if (status && status !== 'All') query.status = status;
    if (category && category !== 'All') query.category = category;
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [{ title: regex }, { description: regex }, { location: regex }];
    }

    const complaints = await Complaint.find(query)
      .populate('farmer', 'name email phone village taluk district')
      .populate('crop', 'nameEn nameKn category')
      .populate('handledBy', 'name')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: complaints.length,
      data: complaints,
    });
  } catch (error) {
    next(error);
  }
};

const updateComplaintStatus = async (req, res, next) => {
  try {
    const { status, resolutionNotes } = req.body;
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found.',
      });
    }

    if (status) {
      complaint.status = status;
      if (status === 'Resolved') {
        complaint.resolvedAt = new Date();
      }
    }
    if (resolutionNotes !== undefined) {
      complaint.resolutionNotes = resolutionNotes;
    }
    complaint.handledBy = req.user._id;

    await complaint.save();
    await complaint.populate([
      { path: 'farmer', select: 'name email phone village taluk district' },
      { path: 'crop', select: 'nameEn nameKn category' },
      { path: 'handledBy', select: 'name' },
    ]);

    res.json({
      success: true,
      message: 'Complaint updated successfully.',
      data: complaint,
    });
  } catch (error) {
    next(error);
  }
};

const deleteComplaint = async (req, res, next) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found.' });
    }

    const isOwner = complaint.farmer.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this complaint.' });
    }

    await complaint.deleteOne();
    res.json({ success: true, message: 'Complaint deleted.' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createComplaint,
  getMyComplaints,
  getAllComplaints,
  updateComplaintStatus,
  deleteComplaint,
};
