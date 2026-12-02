import { Router } from 'express';
import multer from 'multer';
import {
  createWalletDefaultNominal,
  getAllWalletDefaultNominal,
  getWalletDefaultNominalById,
  updateWalletDefaultNominal,
  deleteWalletDefaultNominal,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createWalletDefaultNominal);
router.put('/', upload.any(), updateWalletDefaultNominal);
router.get('/:id', getWalletDefaultNominalById);
router.get('/', getAllWalletDefaultNominal);
router.delete('/:id', deleteWalletDefaultNominal);

export default router;
