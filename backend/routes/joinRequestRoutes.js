import express from 'express';
import {
  getJoinRequests,
  getMyJoinRequests,
  createJoinRequest,
  respondToJoinRequest,
  deleteJoinRequest
} from '../controllers/joinRequestController.js';
import { protect } from '../middleware/auth.js';
import { authorize } from '../middleware/roleCheck.js';

const router = express.Router();

router.get('/my-requests', protect, getMyJoinRequests);
router.get('/projects/:projectId/join-requests', protect, getJoinRequests);
router.post('/projects/:projectId/join-requests', protect, authorize('student'), createJoinRequest);
router.put('/:id', protect, respondToJoinRequest);
router.delete('/:id', protect, deleteJoinRequest);

export default router;

