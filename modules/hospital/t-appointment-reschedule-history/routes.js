import { Router } from 'express';
import multer from 'multer';
import {
  createAppointmentRescheduleHistory,
  getAllAppointmentRescheduleHistory,
  getAppointmentRescheduleHistoryById,
  updateAppointmentRescheduleHistory,
  deleteAppointmentRescheduleHistory,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createAppointmentRescheduleHistory);
router.put('/', upload.any(), updateAppointmentRescheduleHistory);
router.get('/:id', getAppointmentRescheduleHistoryById);
router.get('/', getAllAppointmentRescheduleHistory);
router.delete('/:id', deleteAppointmentRescheduleHistory);

export default router;
