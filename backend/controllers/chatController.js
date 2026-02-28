import Chat from '../models/Chat.js';
import Project from '../models/Project.js';

// @desc    Get chat messages for a project
// @route   GET /api/projects/:projectId/chat
// @access  Private
export const getChatMessages = async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        error: 'Project not found'
      });
    }

    // Check if user is team member
    const isOwner = project.owner.toString() === req.user.id;
    const isTeamMember = project.teamMembers.some(
      member => member.toString() === req.user.id
    );

    if (!isOwner && !isTeamMember && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to view chat for this project'
      });
    }

    const { page = 1, limit = 50 } = req.query;

    const messages = await Chat.find({ project: req.params.projectId })
      .populate('sender', 'name email avatar')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Chat.countDocuments({ project: req.params.projectId });

    res.json({
      success: true,
      count: messages.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      messages: messages.reverse() // Reverse to show oldest first
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

