import { Router } from 'express';
import multer from 'multer';
import {
  createCustomer,
  getAllCustomer,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createCustomer);
router.put('/', upload.any(), updateCustomer);
router.get('/:id', getCustomerById);
router.get('/', getAllCustomer);
router.delete('/:id', deleteCustomer);

export default router;
