import { Router } from 'express';
import multer from 'multer';
import {
  createCustomerCustomNominal,
  getAllCustomerCustomNominal,
  getCustomerCustomNominalById,
  updateCustomerCustomNominal,
  deleteCustomerCustomNominal,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createCustomerCustomNominal);
router.put('/', upload.any(), updateCustomerCustomNominal);
router.get('/:id', getCustomerCustomNominalById);
router.get('/', getAllCustomerCustomNominal);
router.delete('/:id', deleteCustomerCustomNominal);

export default router;
