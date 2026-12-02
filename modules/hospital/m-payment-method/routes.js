import { Router } from 'express';
import multer from 'multer';
import {
  createPaymentMethod,
  getAllPaymentMethod,
  getPaymentMethodById,
  updatePaymentMethod,
  deletePaymentMethod,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createPaymentMethod);
router.put('/', upload.any(), updatePaymentMethod);
router.get('/:id', getPaymentMethodById);
router.get('/', getAllPaymentMethod);
router.delete('/:id', deletePaymentMethod);

export default router;
