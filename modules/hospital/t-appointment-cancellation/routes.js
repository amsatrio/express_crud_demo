import { Router } from 'express';
import multer from 'multer';
import {
  createAppointmentCancellation,
  getAllAppointmentCancellation,
  getAppointmentCancellationById,
  updateAppointmentCancellation,
  deleteAppointmentCancellation,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createAppointmentCancellation);
router.put('/', upload.any(), updateAppointmentCancellation);
router.get('/:id', getAppointmentCancellationById);
router.get('/', getAllAppointmentCancellation);
router.delete('/:id', deleteAppointmentCancellation);

export default router;
