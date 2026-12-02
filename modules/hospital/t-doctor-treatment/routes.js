import { Router } from 'express';
import multer from 'multer';
import {
  createDoctorTreatment,
  getAllDoctorTreatment,
  getDoctorTreatmentById,
  updateDoctorTreatment,
  deleteDoctorTreatment,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createDoctorTreatment);
router.put('/', upload.any(), updateDoctorTreatment);
router.get('/:id', getDoctorTreatmentById);
router.get('/', getAllDoctorTreatment);
router.delete('/:id', deleteDoctorTreatment);

export default router;
