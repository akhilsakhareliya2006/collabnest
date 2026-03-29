import express from 'express';
import { protect } from '../middleware/auth.js';
import { authorize } from '../middleware/roleCheck.js';
import {
  generateCertificatesForProject,
  getCertificatesForProject,
  getMyCertificates
} from '../controllers/certificateController.js';

const router = express.Router();

// Only faculty/admin can generate
router.post('/generate/:projectId', protect, authorize('faculty', 'admin'), generateCertificatesForProject);

// Get all certificates for a project (faculty/admin)
router.get('/project/:projectId', protect, authorize('faculty', 'admin'), getCertificatesForProject);

// Get logged-in user's certificates
router.get('/my', protect, getMyCertificates);

export default router;
