import { Router } from 'express';
import multer from 'multer';
import {
  createCustomerRegisteredCard,
  getAllCustomerRegisteredCard,
  getCustomerRegisteredCardById,
  updateCustomerRegisteredCard,
  deleteCustomerRegisteredCard,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createCustomerRegisteredCard);
router.put('/', upload.any(), updateCustomerRegisteredCard);
router.get('/:id', getCustomerRegisteredCardById);
router.get('/', getAllCustomerRegisteredCard);
router.delete('/:id', deleteCustomerRegisteredCard);

export default router;
