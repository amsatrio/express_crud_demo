import { Router } from 'express';
import multer from 'multer';
import {
  createLocation,
  getAllLocation,
  getLocationById,
  updateLocation,
  deleteLocation,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createLocation);
router.put('/', upload.any(), updateLocation);
router.get('/:id', getLocationById);
router.get('/', getAllLocation);
router.delete('/:id', deleteLocation);

export default router;
