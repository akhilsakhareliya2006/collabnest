import express from 'express';
import { protect } from '../middleware/auth.js';
import { authorize } from '../middleware/roleCheck.js';
import { getNotifications, markNotificationRead, createNotification, getUnreadCount } from '../controllers/notificationController.js';

const router = express.Router();

router.get('/', protect, getNotifications);
router.get('/unread-count', protect, getUnreadCount);
router.put('/:id/read', protect, markNotificationRead);
router.post('/', protect, authorize('faculty', 'admin'), createNotification);

export default router;
