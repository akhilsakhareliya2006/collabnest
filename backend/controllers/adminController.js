import User from '../models/User.js';
import Project from '../models/Project.js';
import JoinRequest from '../models/JoinRequest.js';

export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProjects = await Project.countDocuments();
    const totalJoinRequests = await JoinRequest.countDocuments();

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalProjects,
        totalJoinRequests
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};