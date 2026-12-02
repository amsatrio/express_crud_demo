import { Router } from 'express';
import multer from 'multer';
import {
  createCurrentDoctorSpecialization,
  getAllCurrentDoctorSpecialization,
  getCurrentDoctorSpecializationById,
  updateCurrentDoctorSpecialization,
  deleteCurrentDoctorSpecialization,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createCurrentDoctorSpecialization);
router.put('/', upload.any(), updateCurrentDoctorSpecialization);
router.get('/:id', getCurrentDoctorSpecializationById);
router.get('/', getAllCurrentDoctorSpecialization);
router.delete('/:id', deleteCurrentDoctorSpecialization);

export default router;
