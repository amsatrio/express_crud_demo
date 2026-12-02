import { Router } from 'express';
import multer from 'multer';
import {
  createDoctorOfficeTreatmentPrice,
  getAllDoctorOfficeTreatmentPrice,
  getDoctorOfficeTreatmentPriceById,
  updateDoctorOfficeTreatmentPrice,
  deleteDoctorOfficeTreatmentPrice,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createDoctorOfficeTreatmentPrice);
router.put('/', upload.any(), updateDoctorOfficeTreatmentPrice);
router.get('/:id', getDoctorOfficeTreatmentPriceById);
router.get('/', getAllDoctorOfficeTreatmentPrice);
router.delete('/:id', deleteDoctorOfficeTreatmentPrice);

export default router;
