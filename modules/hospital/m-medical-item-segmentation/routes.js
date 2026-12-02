import { Router } from 'express';
import multer from 'multer';
import {
  createMedicalItemSegmentation,
  getAllMedicalItemSegmentation,
  getMedicalItemSegmentationById,
  updateMedicalItemSegmentation,
  deleteMedicalItemSegmentation,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createMedicalItemSegmentation);
router.put('/', upload.any(), updateMedicalItemSegmentation);
router.get('/:id', getMedicalItemSegmentationById);
router.get('/', getAllMedicalItemSegmentation);
router.delete('/:id', deleteMedicalItemSegmentation);

export default router;
