import express from 'express';
import {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
  getMyProjects,
  getProjectStats,
  getSkillMatch
} from '../controllers/projectController.js';
import { protect } from '../middleware/auth.js';
import { authorize } from '../middleware/roleCheck.js';

const router = express.Router();

router.get('/stats', protect, authorize('admin', 'faculty'), getProjectStats);
router.get('/my-projects', protect, getMyProjects);
router.get('/:id/skill-match', protect, getSkillMatch);
router.get('/:id', protect, getProject);
router.get('/', protect, getProjects);
router.post('/', protect, authorize('student'), createProject);
router.put('/:id', protect, updateProject);
router.delete('/:id', protect, deleteProject);

export default router;

