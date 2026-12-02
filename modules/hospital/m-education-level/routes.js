import { Router } from 'express';
import multer from 'multer';
import {
  createEducationLevel,
  getAllEducationLevel,
  getEducationLevelById,
  updateEducationLevel,
  deleteEducationLevel,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createEducationLevel);
router.put('/', upload.any(), updateEducationLevel);
router.get('/:id', getEducationLevelById);
router.get('/', getAllEducationLevel);
router.delete('/:id', deleteEducationLevel);

export default router;
