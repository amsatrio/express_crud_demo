import { Router } from 'express';
import multer from 'multer';
import {
  createCustomerRelation,
  getAllCustomerRelation,
  getCustomerRelationById,
  updateCustomerRelation,
  deleteCustomerRelation,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createCustomerRelation);
router.put('/', upload.any(), updateCustomerRelation);
router.get('/:id', getCustomerRelationById);
router.get('/', getAllCustomerRelation);
router.delete('/:id', deleteCustomerRelation);

export default router;
