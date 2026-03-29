import File from '../models/File.js';
import Project from '../models/Project.js';
import { createError } from '../utils/errorHandler.js';
import cloudinary from 'cloudinary';
import streamifier from 'streamifier';

// Upload file
export const uploadFile = async (req, res, next) => {
  try {
    const { projectId } = req.params;

    // ✅ SAFE USER ACCESS
    const uploadedBy = req.user?._id?.toString();

    if (!uploadedBy) {
      return next(createError(401, 'User not authenticated'));
    }

    if (!req.file) {
      return next(createError(400, 'No file uploaded'));
    }

    const project = await Project.findById(projectId);
    if (!project) {
      return next(createError(404, 'Project not found'));
    }

    // ✅ SAFE MEMBER CHECK
    const isMember = project.teamMembers?.some(member => {
      if (!member) return false;

      const memberId = member.user
        ? member.user?.toString()
        : member._id
          ? member._id?.toString()
          : member?.toString();

      return memberId === uploadedBy;
    });

    const isCreator = project.owner?.toString() === uploadedBy;

    if (!isMember && !isCreator) {
      return next(createError(403, 'You are not authorized to upload files'));
    }

    const fileType =
      req.file.mimetype.split('/')[1] ||
      req.file.originalname.split('.').pop().toLowerCase();

    let fileUrl = req.file.path || (req.file.filename ? `/uploads/${req.file.filename}` : null);

    // If file was uploaded to memory (cloudinary configured), upload here
    const isCloudinaryConfigured = process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET;
    if (isCloudinaryConfigured && req.file && req.file.buffer) {
      // upload to cloudinary via upload_stream
      const uploadResult = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.v2.uploader.upload_stream({ folder: 'collabnest-files', resource_type: 'auto' }, (error, result) => {
          if (error) return reject(error);
          resolve(result);
        });
        streamifier.createReadStream(req.file.buffer).pipe(uploadStream);
      });

      fileUrl = uploadResult.secure_url;
    }

    const newFile = new File({
      projectId,
      uploadedBy,
      fileUrl: fileUrl,
      fileName: req.file.originalname,
      fileType,
      fileSize: req.file.size
    });

    await newFile.save();

    res.status(201).json({
      success: true,
      message: 'File uploaded successfully',
      file: newFile
    });

  } catch (error) {
    next(error);
  }
};



// Get files
export const getProjectFiles = async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const userId = req.user._id.toString();

    const project = await Project.findById(projectId);
    if (!project) {
      return next(createError(404, 'Project not found'));
    }

    // ✅ SAFE MEMBER CHECK
    const isMember = project.teamMembers?.some(member => {
      if (!member) return false;

      const memberId = member.user
        ? member.user.toString()
        : member._id
          ? member._id.toString()
          : member.toString();

      return memberId === userId;
    });

    const isCreator = project.owner?.toString() === userId;

    if (!isMember && !isCreator && req.user.role !== 'admin') {
      return next(createError(403, 'Not authorized'));
    }

    const files = await File.find({ projectId })
      .populate('uploadedBy', 'name email')
      .sort({ uploadedAt: -1 });

    res.status(200).json({
      success: true,
      files
    });
  } catch (error) {
    next(error);
  }
};



// Delete file
export const deleteFile = async (req, res, next) => {
  try {
    const { fileId } = req.params;

    const file = await File.findById(fileId);
    if (!file) {
      return next(createError(404, 'File not found'));
    }

    if (
      file.uploadedBy.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return next(createError(403, 'Not authorized'));
    }

    // Cloudinary delete
    if (file.fileUrl.includes('cloudinary')) {
      // ✅ FIXED PUBLIC ID EXTRACTION
      const parts = file.fileUrl.split('/');
      const fileName = parts.pop(); // file-123.pdf
      const publicId = `collabnest-files/${fileName.split('.')[0]}`;

      await cloudinary.v2.uploader.destroy(publicId);

    } else {
      const fs = await import('fs');
      const path = await import('path');

      // ✅ SAFE FILE PATH
      const fileName = file.fileUrl.split('/uploads/')[1];
      const filePath = path.join(process.cwd(), 'uploads', fileName);

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await File.findByIdAndDelete(fileId);

    res.status(200).json({
      success: true,
      message: 'File deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};