import { Router } from 'express';
import multer from 'multer';
import {
  createMedicalItemCategory,
  getAllMedicalItemCategory,
  getMedicalItemCategoryById,
  updateMedicalItemCategory,
  deleteMedicalItemCategory,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createMedicalItemCategory);
router.put('/', upload.any(), updateMedicalItemCategory);
router.get('/:id', getMedicalItemCategoryById);
router.get('/', getAllMedicalItemCategory);
router.delete('/:id', deleteMedicalItemCategory);

export default router;
