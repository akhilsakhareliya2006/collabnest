import User from '../models/User.js';
import mongoose from 'mongoose';

// @desc    Get top users for leaderboard
// @route   GET /api/leaderboard
// @access  Private
export const getLeaderboard = async (req, res) => {
  try {
    const leaderboard = await User.aggregate([
      // Only include students
      { $match: { role: 'student', isActive: true } },
      
      // Lookup their badges to get a count
      {
        $lookup: {
          from: 'userbadges',
          localField: '_id',
          foreignField: 'user',
          as: 'earnedBadges'
        }
      },
      
      // Add computed badgeCount field natively
      {
        $addFields: {
          badgeCount: { $size: '$earnedBadges' }
        }
      },
      
      // Only return necessary fields
      {
        $project: {
          name: 1,
          avatar: 1,
          department: 1,
          points: 1,
          completedProjects: 1,
          badgeCount: 1
        }
      },
      
      // Sort aggressively by points descending, tie-break by completedProjects
      {
        $sort: {
          points: -1,
          completedProjects: -1
        }
      },
      
      // Limit to top 50
      { $limit: 50 }
    ]);

    res.status(200).json({
      success: true,
      count: leaderboard.length,
      data: leaderboard
    });
  } catch (error) {
    console.error('Leaderboard Fetch Error:', error);
    res.status(500).json({ success: false, error: 'Server error fetching leaderboard.' });
  }
};
