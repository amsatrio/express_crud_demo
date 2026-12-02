import { Router } from 'express';
import multer from 'multer';
import {
  createMedicalItem,
  getAllMedicalItem,
  getMedicalItemById,
  updateMedicalItem,
  deleteMedicalItem,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createMedicalItem);
router.put('/', upload.any(), updateMedicalItem);
router.get('/:id', getMedicalItemById);
router.get('/', getAllMedicalItem);
router.delete('/:id', deleteMedicalItem);

export default router;
