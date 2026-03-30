import express from 'express';
import { getMyBadges, getUserBadges } from '../controllers/badgeController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/my-badges', getMyBadges);
router.get('/user/:userId', getUserBadges);

export default router;
