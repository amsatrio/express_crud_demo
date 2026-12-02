import { Router } from 'express';
import multer from 'multer';
import {
  createTreatmentDiscount,
  getAllTreatmentDiscount,
  getTreatmentDiscountById,
  updateTreatmentDiscount,
  deleteTreatmentDiscount,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createTreatmentDiscount);
router.put('/', upload.any(), updateTreatmentDiscount);
router.get('/:id', getTreatmentDiscountById);
router.get('/', getAllTreatmentDiscount);
router.delete('/:id', deleteTreatmentDiscount);

export default router;
