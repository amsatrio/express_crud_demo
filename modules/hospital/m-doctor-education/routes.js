import { Router } from 'express';
import multer from 'multer';
import {
  createDoctorEducation,
  getAllDoctorEducation,
  getDoctorEducationById,
  updateDoctorEducation,
  deleteDoctorEducation,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createDoctorEducation);
router.put('/', upload.any(), updateDoctorEducation);
router.get('/:id', getDoctorEducationById);
router.get('/', getAllDoctorEducation);
router.delete('/:id', deleteDoctorEducation);

export default router;
