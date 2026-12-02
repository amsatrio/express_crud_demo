import { Router } from 'express';
import multer from 'multer';
import {
  createCourierDiscount,
  getAllCourierDiscount,
  getCourierDiscountById,
  updateCourierDiscount,
  deleteCourierDiscount,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createCourierDiscount);
router.put('/', upload.any(), updateCourierDiscount);
router.get('/:id', getCourierDiscountById);
router.get('/', getAllCourierDiscount);
router.delete('/:id', deleteCourierDiscount);

export default router;
