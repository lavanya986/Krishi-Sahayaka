const User = require('../models/User');
const AssistanceRequest = require('../models/AssistanceRequest');
const Complaint = require('../models/Complaint');

const getAllFarmers = async (req, res, next) => {
  try {
    const { search, district } = req.query;
    const query = { role: 'farmer' };

    if (district && district !== 'All') {
      query.district = new RegExp(`^${district.trim()}$`, 'i');
    }
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      query.$or = [
        { name: regex },
        { email: regex },
        { phone: regex },
        { village: regex },
        { taluk: regex },
        { district: regex },
      ];
    }

    const farmers = await User.find(query).sort({ createdAt: -1 });

    const enriched = await Promise.all(
      farmers.map(async (farmer) => {
        const [requestCount, complaintCount] = await Promise.all([
          AssistanceRequest.countDocuments({ farmer: farmer._id }),
          Complaint.countDocuments({ farmer: farmer._id }),
        ]);
        return {
          ...farmer.toSafeObject(),
          requestCount,
          complaintCount,
        };
      })
    );

    res.json({
      success: true,
      count: enriched.length,
      data: enriched,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllFarmers };
