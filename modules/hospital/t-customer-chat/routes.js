import { Router } from 'express';
import multer from 'multer';
import {
  createCustomerChat,
  getAllCustomerChat,
  getCustomerChatById,
  updateCustomerChat,
  deleteCustomerChat,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createCustomerChat);
router.put('/', upload.any(), updateCustomerChat);
router.get('/:id', getCustomerChatById);
router.get('/', getAllCustomerChat);
router.delete('/:id', deleteCustomerChat);

export default router;
