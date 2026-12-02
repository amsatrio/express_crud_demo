import { Router } from 'express';
import multer from 'multer';
import {
  createCourierType,
  getAllCourierType,
  getCourierTypeById,
  updateCourierType,
  deleteCourierType,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createCourierType);
router.put('/', upload.any(), updateCourierType);
router.get('/:id', getCourierTypeById);
router.get('/', getAllCourierType);
router.delete('/:id', deleteCourierType);

export default router;
