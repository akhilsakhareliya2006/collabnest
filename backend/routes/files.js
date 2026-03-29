import express from 'express';
import { uploadFile, getProjectFiles, deleteFile } from '../controllers/fileController.js';
import { protect } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// All routes require authentication
router.use(protect);

// Upload file
router.post('/upload/:projectId', protect, upload.single('file'), uploadFile);
// Get files for a project
router.get('/:projectId', getProjectFiles);

// Delete file
router.delete('/:fileId', deleteFile);

export default router;