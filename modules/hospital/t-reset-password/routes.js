import { Router } from 'express';
import multer from 'multer';
import {
  createResetPassword,
  getAllResetPassword,
  getResetPasswordById,
  updateResetPassword,
  deleteResetPassword,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createResetPassword);
router.put('/', upload.any(), updateResetPassword);
router.get('/:id', getResetPasswordById);
router.get('/', getAllResetPassword);
router.delete('/:id', deleteResetPassword);

export default router;
