import { Router } from 'express';
import multer from 'multer';
import {
  createDoctorOfficeTreatment,
  getAllDoctorOfficeTreatment,
  getDoctorOfficeTreatmentById,
  updateDoctorOfficeTreatment,
  deleteDoctorOfficeTreatment,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createDoctorOfficeTreatment);
router.put('/', upload.any(), updateDoctorOfficeTreatment);
router.get('/:id', getDoctorOfficeTreatmentById);
router.get('/', getAllDoctorOfficeTreatment);
router.delete('/:id', deleteDoctorOfficeTreatment);

export default router;
