import { Router } from 'express';
import multer from 'multer';
import {
  createMedicalItemPurchase,
  getAllMedicalItemPurchase,
  getMedicalItemPurchaseById,
  updateMedicalItemPurchase,
  deleteMedicalItemPurchase,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createMedicalItemPurchase);
router.put('/', upload.any(), updateMedicalItemPurchase);
router.get('/:id', getMedicalItemPurchaseById);
router.get('/', getAllMedicalItemPurchase);
router.delete('/:id', deleteMedicalItemPurchase);

export default router;
