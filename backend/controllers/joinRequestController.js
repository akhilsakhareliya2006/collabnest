import JoinRequest from '../models/JoinRequest.js';
import Project from '../models/Project.js';
import { calculateSkillMatch } from '../utils/skillMatch.js';
import sendEmail from '../utils/emailService.js';
import { awardBadge } from '../utils/badgeService.js';

// @desc    Get all join requests for a project
// @route   GET /api/projects/:projectId/join-requests
// @access  Private
export const getJoinRequests = async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        error: 'Project not found'
      });
    }

    // Only owner can see requests
    if (project.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to view join requests'
      });
    }

    const requests = await JoinRequest.find({ project: req.params.projectId })
      .populate('applicant', 'name email department year skills')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: requests.length,
      requests
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get user's join requests
// @route   GET /api/join-requests/my-requests
// @access  Private
export const getMyJoinRequests = async (req, res) => {
  try {
    const requests = await JoinRequest.find({ applicant: req.user.id })
      .populate('project', 'title description owner teamMembers maxTeamSize status')
      .populate('project.owner', 'name email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: requests.length,
      requests
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Create join request
// @route   POST /api/projects/:projectId/join-requests
// @access  Private/Student
export const createJoinRequest = async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        error: 'Project not found'
      });
    }

    // Check if project is closed or full
    if (project.isClosed) {
      return res.status(400).json({
        success: false,
        error: 'This project is closed'
      });
    }

    if (project.teamMembers.length >= project.maxTeamSize) {
      return res.status(400).json({
        success: false,
        error: 'Project team is full'
      });
    }

    // Check if user is already a member
    if (project.teamMembers.some(member => member.toString() === req.user.id)) {
      return res.status(400).json({
        success: false,
        error: 'You are already a member of this project'
      });
    }

    // Check if request already exists
    const existingRequest = await JoinRequest.findOne({
      project: req.params.projectId,
      applicant: req.user.id
    });

    if (existingRequest) {
      return res.status(400).json({
        success: false,
        error: 'You have already sent a join request for this project'
      });
    }

    // Calculate skill match
    const skillMatchPercentage = calculateSkillMatch(
      project.requiredSkills,
      req.user.skills || []
    );

    const joinRequest = await JoinRequest.create({
      project: req.params.projectId,
      applicant: req.user.id,
      message: req.body.message,
      skillMatchPercentage
    });

    const populatedRequest = await JoinRequest.findById(joinRequest._id)
      .populate('applicant', 'name email department year skills')
      .populate('project', 'title description');

    res.status(201).json({
      success: true,
      request: populatedRequest
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Accept/Reject join request
// @route   PUT /api/join-requests/:id
// @access  Private
export const respondToJoinRequest = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['accepted', 'rejected'].includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Status must be either accepted or rejected'
      });
    }

    const joinRequest = await JoinRequest.findById(req.params.id)
      .populate('project')
      .populate('applicant', 'name email');

    if (!joinRequest) {
      return res.status(404).json({
        success: false,
        error: 'Join request not found'
      });
    }

    const project = joinRequest.project;

    // Only project owner can respond
    if (project.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to respond to this request'
      });
    }

    if (joinRequest.status !== 'pending') {
      return res.status(400).json({
        success: false,
        error: 'This request has already been responded to'
      });
    }

    if (status === 'accepted') {
      // Check if team is full
      if (project.teamMembers.length >= project.maxTeamSize) {
        return res.status(400).json({
          success: false,
        error: 'Project team is full'
        });
      }

      // Add user to team
      project.teamMembers.push(joinRequest.applicant._id);
      
      // Auto-close if team is full
      if (project.teamMembers.length >= project.maxTeamSize) {
        project.isClosed = true;
      }

      await project.save();

      // Check if user is now part of multiple projects (awarding Team Player)
      const joinedProjectsCount = await Project.countDocuments({ teamMembers: joinRequest.applicant._id });
      if (joinedProjectsCount >= 2) {
        await awardBadge(joinRequest.applicant._id, 'Team Player');
      }
    }

    joinRequest.status = status;
    joinRequest.respondedAt = new Date();
    await joinRequest.save();

    const updatedRequest = await JoinRequest.findById(joinRequest._id)
      .populate('applicant', 'name email department year skills')
      .populate('project', 'title description teamMembers');

    // Send Email Notification
    if (updatedRequest) {
      const action = status === 'accepted' ? 'accepted into' : 'rejected from';
      await sendEmail({
        to: updatedRequest.applicant.email,
        subject: `CollabNest: Join Request ${status === 'accepted' ? 'Accepted' : 'Rejected'}`,
        text: `Hi ${updatedRequest.applicant.name},\n\nYour request to join the project "${updatedRequest.project.title}" has been ${action} the team.\n\nLog in to CollabNest to check the details.`,
      });
    }

    res.json({
      success: true,
      request: updatedRequest,
      message: status === 'accepted' 
        ? 'Join request accepted. User added to team.' 
        : 'Join request rejected.'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Delete join request
// @route   DELETE /api/join-requests/:id
// @access  Private
export const deleteJoinRequest = async (req, res) => {
  try {
    const joinRequest = await JoinRequest.findById(req.params.id);

    if (!joinRequest) {
      return res.status(404).json({
        success: false,
        error: 'Join request not found'
      });
    }

    // Only applicant or admin can delete
    if (joinRequest.applicant.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to delete this request'
      });
    }

    await joinRequest.deleteOne();

    res.json({
      success: true,
      message: 'Join request deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

