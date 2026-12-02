import { Router } from 'express';
import multer from 'multer';
import {
  createDoctorOfficeSchedule,
  getAllDoctorOfficeSchedule,
  getDoctorOfficeScheduleById,
  updateDoctorOfficeSchedule,
  deleteDoctorOfficeSchedule,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createDoctorOfficeSchedule);
router.put('/', upload.any(), updateDoctorOfficeSchedule);
router.get('/:id', getDoctorOfficeScheduleById);
router.get('/', getAllDoctorOfficeSchedule);
router.delete('/:id', deleteDoctorOfficeSchedule);

export default router;
