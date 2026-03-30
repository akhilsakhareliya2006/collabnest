import UserBadge from '../models/UserBadge.js';
import User from '../models/User.js';

// @desc    Get logged-in user's badges
// @route   GET /api/badges/my-badges
// @access  Private
export const getMyBadges = async (req, res) => {
  try {
    const userBadges = await UserBadge.find({ user: req.user._id })
      .populate('badge', 'name description icon')
      .sort('-awardedAt');

    res.status(200).json({
      success: true,
      count: userBadges.length,
      data: userBadges
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error fetching badges',
      error: error.message
    });
  }
};

// @desc    Get any user's badges
// @route   GET /api/badges/user/:userId
// @access  Private (though could be public depending on privacy)
export const getUserBadges = async (req, res) => {
  try {
    // Check if user exists first to return semantic errors
    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const userBadges = await UserBadge.find({ user: req.params.userId })
      .populate('badge', 'name description icon')
      .sort('-awardedAt');

    res.status(200).json({
      success: true,
      count: userBadges.length,
      data: userBadges
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error fetching badges for user',
      error: error.message
    });
  }
};
