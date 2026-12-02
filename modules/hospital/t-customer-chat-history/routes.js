import { Router } from 'express';
import multer from 'multer';
import {
  createCustomerChatHistory,
  getAllCustomerChatHistory,
  getCustomerChatHistoryById,
  updateCustomerChatHistory,
  deleteCustomerChatHistory,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createCustomerChatHistory);
router.put('/', upload.any(), updateCustomerChatHistory);
router.get('/:id', getCustomerChatHistoryById);
router.get('/', getAllCustomerChatHistory);
router.delete('/:id', deleteCustomerChatHistory);

export default router;
