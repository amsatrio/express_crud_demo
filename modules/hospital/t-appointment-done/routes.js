import { Router } from 'express';
import multer from 'multer';
import {
  createAppointmentDone,
  getAllAppointmentDone,
  getAppointmentDoneById,
  updateAppointmentDone,
  deleteAppointmentDone,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createAppointmentDone);
router.put('/', upload.any(), updateAppointmentDone);
router.get('/:id', getAppointmentDoneById);
router.get('/', getAllAppointmentDone);
router.delete('/:id', deleteAppointmentDone);

export default router;
