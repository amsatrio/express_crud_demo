import { Router } from 'express';
import multer from 'multer';
import {
  createDoctorOffice,
  getAllDoctorOffice,
  getDoctorOfficeById,
  updateDoctorOffice,
  deleteDoctorOffice,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createDoctorOffice);
router.put('/', upload.any(), updateDoctorOffice);
router.get('/:id', getDoctorOfficeById);
router.get('/', getAllDoctorOffice);
router.delete('/:id', deleteDoctorOffice);

export default router;
