import { Router } from 'express';
import multer from 'multer';
import {
  createBank,
  getAllBank,
  getBankById,
  updateBank,
  deleteBank,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createBank);
router.put('/', upload.any(), updateBank);
router.get('/:id', getBankById);
router.get('/', getAllBank);
router.delete('/:id', deleteBank);

export default router;
