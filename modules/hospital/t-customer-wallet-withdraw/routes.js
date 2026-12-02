import { Router } from 'express';
import multer from 'multer';
import {
  createCustomerWalletWithdraw,
  getAllCustomerWalletWithdraw,
  getCustomerWalletWithdrawById,
  updateCustomerWalletWithdraw,
  deleteCustomerWalletWithdraw,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createCustomerWalletWithdraw);
router.put('/', upload.any(), updateCustomerWalletWithdraw);
router.get('/:id', getCustomerWalletWithdrawById);
router.get('/', getAllCustomerWalletWithdraw);
router.delete('/:id', deleteCustomerWalletWithdraw);

export default router;
