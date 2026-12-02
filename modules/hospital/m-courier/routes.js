import { Router } from 'express';
import multer from 'multer';
import {
  createCourier,
  getAllCourier,
  getCourierById,
  updateCourier,
  deleteCourier,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createCourier);
router.put('/', upload.any(), updateCourier);
router.get('/:id', getCourierById);
router.get('/', getAllCourier);
router.delete('/:id', deleteCourier);

export default router;
