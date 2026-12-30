const User = require('../models/User');
const Crop = require('../models/Crop');
const Scheme = require('../models/Scheme');
const AssistanceRequest = require('../models/AssistanceRequest');
const Complaint = require('../models/Complaint');

const getFarmerDashboard = async (req, res, next) => {
  try {
    const farmerId = req.user._id;

    const [
      totalRequests,
      pendingRequests,
      inProgressRequests,
      resolvedRequests,
      totalComplaints,
      resolvedComplaints,
      recentRequests,
      recentComplaints,
      totalCrops,
      totalSchemes,
    ] = await Promise.all([
      AssistanceRequest.countDocuments({ farmer: farmerId }),
      AssistanceRequest.countDocuments({ farmer: farmerId, status: 'Pending' }),
      AssistanceRequest.countDocuments({ farmer: farmerId, status: 'In Progress' }),
      AssistanceRequest.countDocuments({ farmer: farmerId, status: { $in: ['Resolved', 'Closed'] } }),
      Complaint.countDocuments({ farmer: farmerId }),
      Complaint.countDocuments({ farmer: farmerId, status: 'Resolved' }),
      AssistanceRequest.find({ farmer: farmerId })
        .populate('crop', 'nameEn nameKn')
        .sort({ createdAt: -1 })
        .limit(5),
      Complaint.find({ farmer: farmerId })
        .populate('crop', 'nameEn nameKn')
        .sort({ createdAt: -1 })
        .limit(5),
      Crop.countDocuments(),
      Scheme.countDocuments(),
    ]);

    res.json({
      success: true,
      data: {
        stats: {
          totalRequests,
          pendingRequests,
          inProgressRequests,
          resolvedRequests,
          totalComplaints,
          resolvedComplaints,
          totalCrops,
          totalSchemes,
        },
        recentRequests,
        recentComplaints,
      },
    });
  } catch (error) {
    next(error);
  }
};

const getAdminDashboard = async (req, res, next) => {
  try {
    const [
      totalFarmers,
      totalCrops,
      totalSchemes,
      totalRequests,
      pendingRequests,
      inProgressRequests,
      resolvedRequests,
      totalComplaints,
      openComplaints,
      resolvedComplaints,
      recentRequests,
      recentComplaints,
      complaintsByCategory,
    ] = await Promise.all([
      User.countDocuments({ role: 'farmer' }),
      Crop.countDocuments(),
      Scheme.countDocuments(),
      AssistanceRequest.countDocuments(),
      AssistanceRequest.countDocuments({ status: 'Pending' }),
      AssistanceRequest.countDocuments({ status: 'In Progress' }),
      AssistanceRequest.countDocuments({ status: { $in: ['Resolved', 'Closed'] } }),
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: { $in: ['Submitted', 'Under Review', 'In Progress'] } }),
      Complaint.countDocuments({ status: 'Resolved' }),
      AssistanceRequest.find()
        .populate('farmer', 'name district')
        .populate('crop', 'nameEn nameKn')
        .sort({ createdAt: -1 })
        .limit(6),
      Complaint.find()
        .populate('farmer', 'name district')
        .populate('crop', 'nameEn nameKn')
        .sort({ createdAt: -1 })
        .limit(6),
      Complaint.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
    ]);

    res.json({
      success: true,
      data: {
        stats: {
          totalFarmers,
          totalCrops,
          totalSchemes,
          totalRequests,
          pendingRequests,
          inProgressRequests,
          resolvedRequests,
          totalComplaints,
          openComplaints,
          resolvedComplaints,
        },
        recentRequests,
        recentComplaints,
        complaintsByCategory,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getFarmerDashboard, getAdminDashboard };
