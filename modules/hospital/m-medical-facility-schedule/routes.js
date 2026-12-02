import { Router } from 'express';
import multer from 'multer';
import {
  createMedicalFacilitySchedule,
  getAllMedicalFacilitySchedule,
  getMedicalFacilityScheduleById,
  updateMedicalFacilitySchedule,
  deleteMedicalFacilitySchedule,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createMedicalFacilitySchedule);
router.put('/', upload.any(), updateMedicalFacilitySchedule);
router.get('/:id', getMedicalFacilityScheduleById);
router.get('/', getAllMedicalFacilitySchedule);
router.delete('/:id', deleteMedicalFacilitySchedule);

export default router;
