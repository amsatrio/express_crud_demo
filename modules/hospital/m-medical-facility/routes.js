import { Router } from 'express';
import multer from 'multer';
import {
  createMedicalFacility,
  getAllMedicalFacility,
  getMedicalFacilityById,
  updateMedicalFacility,
  deleteMedicalFacility,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createMedicalFacility);
router.put('/', upload.any(), updateMedicalFacility);
router.get('/:id', getMedicalFacilityById);
router.get('/', getAllMedicalFacility);
router.delete('/:id', deleteMedicalFacility);

export default router;
