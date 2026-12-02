import { Router } from 'express';
import multer from 'multer';
import {
  createCustomerVaHistory,
  getAllCustomerVaHistory,
  getCustomerVaHistoryById,
  updateCustomerVaHistory,
  deleteCustomerVaHistory,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createCustomerVaHistory);
router.put('/', upload.any(), updateCustomerVaHistory);
router.get('/:id', getCustomerVaHistoryById);
router.get('/', getAllCustomerVaHistory);
router.delete('/:id', deleteCustomerVaHistory);

export default router;
