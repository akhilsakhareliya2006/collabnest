import express from 'express';
import { getChatMessages } from '../controllers/chatController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/projects/:projectId/chat', protect, getChatMessages);

export default router;

