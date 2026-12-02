import { Router } from 'express';
import multer from 'multer';
import {
  createDoctor,
  getAllDoctor,
  getDoctorById,
  updateDoctor,
  deleteDoctor,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createDoctor);
router.put('/', upload.any(), updateDoctor);
router.get('/:id', getDoctorById);
router.get('/', getAllDoctor);
router.delete('/:id', deleteDoctor);

export default router;
