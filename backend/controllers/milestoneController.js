import Milestone from '../models/Milestone.js';
import Project from '../models/Project.js';

// @desc    Get all milestones for a project
// @route   GET /api/projects/:projectId/milestones
// @access  Private
export const getMilestones = async (req, res) => {
  try {
    const milestones = await Milestone.find({ project: req.params.projectId })
      .populate('completedBy', 'name email')
      .sort({ dueDate: 1 });

    res.json({
      success: true,
      count: milestones.length,
      milestones
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Create milestone
// @route   POST /api/projects/:projectId/milestones
// @access  Private
export const createMilestone = async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        error: 'Project not found'
      });
    }

    // Check if user is owner or team member
    const isOwner = project.owner.toString() === req.user.id;
    const isTeamMember = project.teamMembers.some(
      member => member.toString() === req.user.id
    );

    if (!isOwner && !isTeamMember && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to create milestones for this project'
      });
    }

    const milestone = await Milestone.create({
      ...req.body,
      project: req.params.projectId
    });

    const populatedMilestone = await Milestone.findById(milestone._id)
      .populate('completedBy', 'name email');

    res.status(201).json({
      success: true,
      milestone: populatedMilestone
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Update milestone
// @route   PUT /api/milestones/:id
// @access  Private
export const updateMilestone = async (req, res) => {
  try {
    let milestone = await Milestone.findById(req.params.id).populate('project');

    if (!milestone) {
      return res.status(404).json({
        success: false,
        error: 'Milestone not found'
      });
    }

    const project = milestone.project;
    const isOwner = project.owner.toString() === req.user.id;
    const isTeamMember = project.teamMembers.some(
      member => member.toString() === req.user.id
    );

    if (!isOwner && !isTeamMember && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to update this milestone'
      });
    }

    const { title, description, dueDate, status } = req.body;
    const fieldsToUpdate = {};

    if (title) fieldsToUpdate.title = title;
    if (description) fieldsToUpdate.description = description;
    if (dueDate) fieldsToUpdate.dueDate = dueDate;
    if (status) {
      fieldsToUpdate.status = status;
      if (status === 'completed') {
        fieldsToUpdate.completedAt = new Date();
        fieldsToUpdate.completedBy = req.user.id;
      }
    }

    milestone = await Milestone.findByIdAndUpdate(
      req.params.id,
      fieldsToUpdate,
      { new: true, runValidators: true }
    )
      .populate('completedBy', 'name email')
      .populate('project');

    // Update project progress based on completed milestones
    if (status === 'completed') {
      const allMilestones = await Milestone.find({ project: project._id });
      const completedCount = allMilestones.filter(m => m.status === 'completed').length;
      const progress = Math.round((completedCount / allMilestones.length) * 100);
      
      await Project.findByIdAndUpdate(project._id, { progress });
    }

    res.json({
      success: true,
      milestone
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Delete milestone
// @route   DELETE /api/milestones/:id
// @access  Private
export const deleteMilestone = async (req, res) => {
  try {
    const milestone = await Milestone.findById(req.params.id).populate('project');

    if (!milestone) {
      return res.status(404).json({
        success: false,
        error: 'Milestone not found'
      });
    }

    const project = milestone.project;
    if (project.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to delete this milestone'
      });
    }

    await milestone.deleteOne();

    res.json({
      success: true,
      message: 'Milestone deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

