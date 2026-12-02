import { Router } from 'express';
import multer from 'multer';
import {
  createCustomerVa,
  getAllCustomerVa,
  getCustomerVaById,
  updateCustomerVa,
  deleteCustomerVa,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createCustomerVa);
router.put('/', upload.any(), updateCustomerVa);
router.get('/:id', getCustomerVaById);
router.get('/', getAllCustomerVa);
router.delete('/:id', deleteCustomerVa);

export default router;
