import { Router } from 'express';
import multer from 'multer';
import {
  createMedicalItemPurchaseDetail,
  getAllMedicalItemPurchaseDetail,
  getMedicalItemPurchaseDetailById,
  updateMedicalItemPurchaseDetail,
  deleteMedicalItemPurchaseDetail,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createMedicalItemPurchaseDetail);
router.put('/', upload.any(), updateMedicalItemPurchaseDetail);
router.get('/:id', getMedicalItemPurchaseDetailById);
router.get('/', getAllMedicalItemPurchaseDetail);
router.delete('/:id', deleteMedicalItemPurchaseDetail);

export default router;
