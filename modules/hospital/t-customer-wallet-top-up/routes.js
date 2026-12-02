import { Router } from 'express';
import multer from 'multer';
import {
  createCustomerWalletTopUp,
  getAllCustomerWalletTopUp,
  getCustomerWalletTopUpById,
  updateCustomerWalletTopUp,
  deleteCustomerWalletTopUp,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createCustomerWalletTopUp);
router.put('/', upload.any(), updateCustomerWalletTopUp);
router.get('/:id', getCustomerWalletTopUpById);
router.get('/', getAllCustomerWalletTopUp);
router.delete('/:id', deleteCustomerWalletTopUp);

export default router;
