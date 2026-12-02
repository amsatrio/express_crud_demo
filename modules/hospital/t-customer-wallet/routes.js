import { Router } from 'express';
import multer from 'multer';
import {
  createCustomerWallet,
  getAllCustomerWallet,
  getCustomerWalletById,
  updateCustomerWallet,
  deleteCustomerWallet,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createCustomerWallet);
router.put('/', upload.any(), updateCustomerWallet);
router.get('/:id', getCustomerWalletById);
router.get('/', getAllCustomerWallet);
router.delete('/:id', deleteCustomerWallet);

export default router;
