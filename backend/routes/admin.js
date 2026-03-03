import express from 'express';
import { protect } from '../middleware/auth.js';
import { authorize } from '../middleware/roleCheck.js';
import {
  getDashboardStats
} from '../controllers/adminController.js';

const router = express.Router();

router.get(
  '/dashboard',
  protect,
  authorize('admin'),
  getDashboardStats
);

export default router;