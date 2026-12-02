import { Router } from 'express';
import multer from 'multer';
import {
  createLocationLevel,
  getAllLocationLevel,
  getLocationLevelById,
  updateLocationLevel,
  deleteLocationLevel,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createLocationLevel);
router.put('/', upload.any(), updateLocationLevel);
router.get('/:id', getLocationLevelById);
router.get('/', getAllLocationLevel);
router.delete('/:id', deleteLocationLevel);

export default router;
