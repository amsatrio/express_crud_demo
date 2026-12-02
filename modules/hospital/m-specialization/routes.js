import { Router } from 'express';
import multer from 'multer';
import {
  createSpecialization,
  getAllSpecialization,
  getSpecializationById,
  updateSpecialization,
  deleteSpecialization,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createSpecialization);
router.put('/', upload.any(), updateSpecialization);
router.get('/:id', getSpecializationById);
router.get('/', getAllSpecialization);
router.delete('/:id', deleteSpecialization);

export default router;
