import Project from '../models/Project.js';
import Notification from '../models/Notification.js';
import { calculateSkillMatch } from '../utils/skillMatch.js';
import { getIO } from '../config/socket.js';
import sendEmail from '../utils/emailService.js';
import { awardBadge } from '../utils/badgeService.js';
import User from '../models/User.js';

// @desc    Get all projects
// @route   GET /api/projects
// @access  Private
export const getProjects = async (req, res) => {
  try {
    const { status, department, search, page = 1, limit = 10 } = req.query;
    const query = {};

    if (status) query.status = status;
    if (department) query.department = department;
    if (search) {
      // Fallback to partial matching in title/description/techStack
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { techStack: { $regex: search, $options: 'i' } }
      ];
    }

    const projects = await Project.find(query)
      .populate('owner', 'name email department year skills')
      .populate('teamMembers', 'name email department year skills')
      .populate('approvedBy', 'name email')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const total = await Project.countDocuments(query);

    res.json({
      success: true,
      count: projects.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      projects
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get single project
// @route   GET /api/projects/:id
// @access  Private
export const getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('owner', 'name email department year skills')
      .populate('teamMembers', 'name email department year skills avatar')
      .populate('approvedBy', 'name email');

    if (!project) {
      return res.status(404).json({
        success: false,
        error: 'Project not found'
      });
    }

    res.json({
      success: true,
      project
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Create project
// @route   POST /api/projects
// @access  Private/Student
export const createProject = async (req, res) => {
  try {
    const { title, description, maxTeamSize, requiredSkills, techStack, department } = req.body;

    const project = await Project.create({
      title,
      description,
      owner: req.user.id,
      teamMembers: [req.user.id],
      maxTeamSize: maxTeamSize || 4,
      requiredSkills: requiredSkills || [],
      techStack: techStack || [],
      department: department || req.user.department
    });

    const populatedProject = await Project.findById(project._id)
      .populate('owner', 'name email department year skills');

    res.status(201).json({
      success: true,
      project: populatedProject
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Update project
// @route   PUT /api/projects/:id
// @access  Private
export const updateProject = async (req, res) => {
  try {
    let project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        error: 'Project not found'
      });
    }

    // Check ownership or admin/faculty
    if (project.owner.toString() !== req.user.id && 
        req.user.role !== 'admin' && 
        req.user.role !== 'faculty') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to update this project'
      });
    }

    const { title, description, maxTeamSize, requiredSkills, techStack, status, facultyFeedback, progress } = req.body;
    const fieldsToUpdate = {};
    const prevStatus = project.status;

    if (title) fieldsToUpdate.title = title;
    if (description) fieldsToUpdate.description = description;
    if (maxTeamSize) fieldsToUpdate.maxTeamSize = maxTeamSize;
    if (requiredSkills) fieldsToUpdate.requiredSkills = requiredSkills;
    if (techStack) fieldsToUpdate.techStack = techStack;
    if (progress !== undefined) fieldsToUpdate.progress = progress;

    // Faculty can approve/reject and add feedback
    if (req.user.role === 'faculty' || req.user.role === 'admin') {
      if (status) {
        fieldsToUpdate.status = status;
        if (status === 'approved') {
          fieldsToUpdate.approvedBy = req.user.id;
          fieldsToUpdate.approvedAt = new Date();
        }
      }
      if (facultyFeedback) fieldsToUpdate.facultyFeedback = facultyFeedback;
    }

    project = await Project.findByIdAndUpdate(
      req.params.id,
      fieldsToUpdate,
      { new: true, runValidators: true }
    )
      .populate('owner', 'name email department year skills')
      .populate('teamMembers', 'name email department year skills')
      .populate('approvedBy', 'name email');

    // Notify project owner when status changes
    if (fieldsToUpdate.status && fieldsToUpdate.status !== prevStatus) {
      if (fieldsToUpdate.status === 'completed') {
        const uniqueMembers = new Set([
          project.owner._id.toString(),
          ...project.teamMembers.map(m => m._id.toString())
        ]);
        for (const memberId of uniqueMembers) {
          // Gamification: Earn +50 Points and +1 Completed Project stat natively securely
          await User.findByIdAndUpdate(memberId, { $inc: { points: 50, completedProjects: 1 } });
          await awardBadge(memberId, 'Project Finisher');
        }
      }

      const action = fieldsToUpdate.status === 'approved' ? 'approved' : fieldsToUpdate.status === 'rejected' ? 'rejected' : fieldsToUpdate.status;
      const notification = await Notification.create({
        user: project.owner._id,
        title: `Project ${action}`,
        message: `Your project "${project.title}" has been ${action} by ${req.user.name}.`,
        type: fieldsToUpdate.status === 'approved' ? 'success' : fieldsToUpdate.status === 'rejected' ? 'warning' : 'info',
        isRead: false
      });

      // Send Email Notification
      if (fieldsToUpdate.status === 'approved' || fieldsToUpdate.status === 'rejected') {
        await sendEmail({
          to: project.owner.email,
          subject: `CollabNest: Your Project "${project.title}" has been ${action}`,
          text: `Hi ${project.owner.name},\n\nYour project "${project.title}" has been ${action} by ${req.user.name}.\n\nLog in to CollabNest to check the details.`,
        });
      }

      try {
        const io = getIO();
        io.to(`user-${project.owner._id}`).emit('project-status-updated', {
          notification
        });
      } catch (ioError) {
        console.error('Socket emit failed:', ioError.message);
      }
    }

    res.json({
      success: true,
      project
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Delete project
// @route   DELETE /api/projects/:id
// @access  Private
export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        error: 'Project not found'
      });
    }

    // Only owner or admin can delete
    if (project.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to delete this project'
      });
    }

    await project.deleteOne();

    res.json({
      success: true,
      message: 'Project deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get user's projects
// @route   GET /api/projects/my-projects
// @access  Private
export const getMyProjects = async (req, res) => {
  try {
    const projects = await Project.find({
      $or: [
        { owner: req.user.id },
        { teamMembers: req.user.id }
      ]
    })
      .populate('owner', 'name email department year skills')
      .populate('teamMembers', 'name email department year skills')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: projects.length,
      projects
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get project statistics
// @route   GET /api/projects/stats
// @access  Private/Admin/Faculty
export const getProjectStats = async (req, res) => {
  try {
    const totalProjects = await Project.countDocuments();
    const pendingProjects = await Project.countDocuments({ status: 'pending' });
    const approvedProjects = await Project.countDocuments({ status: 'approved' });
    const inProgressProjects = await Project.countDocuments({ status: 'in-progress' });
    const completedProjects = await Project.countDocuments({ status: 'completed' });

    // Tech stack usage
    const techStackStats = await Project.aggregate([
      { $unwind: '$techStack' },
      { $group: { _id: '$techStack', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    // Department-wise projects
    const departmentStats = await Project.aggregate([
      { $group: { _id: '$department', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Completion rate
    const completionRate = totalProjects > 0 
      ? ((completedProjects / totalProjects) * 100).toFixed(2)
      : 0;

    res.json({
      success: true,
      stats: {
        totalProjects,
        pendingProjects,
        approvedProjects,
        inProgressProjects,
        completedProjects,
        completionRate: parseFloat(completionRate),
        techStackStats,
        departmentStats
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Calculate skill match for a project
// @route   GET /api/projects/:id/skill-match
// @access  Private
export const getSkillMatch = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        error: 'Project not found'
      });
    }

    const matchPercentage = calculateSkillMatch(
      project.requiredSkills,
      req.user.skills || []
    );

    res.json({
      success: true,
      matchPercentage,
      requiredSkills: project.requiredSkills,
      userSkills: req.user.skills || []
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

