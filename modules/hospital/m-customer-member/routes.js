import { Router } from 'express';
import multer from 'multer';
import {
  createCustomerMember,
  getAllCustomerMember,
  getCustomerMemberById,
  updateCustomerMember,
  deleteCustomerMember,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createCustomerMember);
router.put('/', upload.any(), updateCustomerMember);
router.get('/:id', getCustomerMemberById);
router.get('/', getAllCustomerMember);
router.delete('/:id', deleteCustomerMember);

export default router;
