import { Router } from 'express';
import multer from 'multer';
import {
  createBiodataAddress,
  getAllBiodataAddress,
  getBiodataAddressById,
  updateBiodataAddress,
  deleteBiodataAddress,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createBiodataAddress);
router.put('/', upload.any(), updateBiodataAddress);
router.get('/:id', getBiodataAddressById);
router.get('/', getAllBiodataAddress);
router.delete('/:id', deleteBiodataAddress);

export default router;
