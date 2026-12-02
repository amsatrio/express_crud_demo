import { Router } from 'express';
import multer from 'multer';
import {
  createAppointment,
  getAllAppointment,
  getAppointmentById,
  updateAppointment,
  deleteAppointment,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createAppointment);
router.put('/', upload.any(), updateAppointment);
router.get('/:id', getAppointmentById);
router.get('/', getAllAppointment);
router.delete('/:id', deleteAppointment);

export default router;
