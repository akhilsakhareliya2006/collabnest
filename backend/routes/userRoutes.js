import express from 'express';
import {
  getUsers,
  getUser,
  updateProfile,
  updateUser,
  deleteUser,
  getUserStats
} from '../controllers/userController.js';
import { uploadProfileImage, deleteProfileImage } from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';
import { authorize } from '../middleware/roleCheck.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.get('/stats', protect, authorize('admin'), getUserStats);
router.get('/', protect, authorize('admin'), getUsers);
router.get('/:id', protect, getUser);
router.put('/profile', protect, updateProfile);
router.post('/upload-profile', protect, upload.single('image'), uploadProfileImage);
router.delete('/delete-profile', protect, deleteProfileImage);
router.put('/:id', protect, authorize('admin'), updateUser);
router.delete('/:id', protect, authorize('admin'), deleteUser);

export default router;

