import { Router } from 'express';
import multer from 'multer';
import {
  createMedicalFacilityCategory,
  getAllMedicalFacilityCategory,
  getMedicalFacilityCategoryById,
  updateMedicalFacilityCategory,
  deleteMedicalFacilityCategory,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createMedicalFacilityCategory);
router.put('/', upload.any(), updateMedicalFacilityCategory);
router.get('/:id', getMedicalFacilityCategoryById);
router.get('/', getAllMedicalFacilityCategory);
router.delete('/:id', deleteMedicalFacilityCategory);

export default router;
