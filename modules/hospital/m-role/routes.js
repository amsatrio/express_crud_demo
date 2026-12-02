import { Router } from 'express';
import multer from 'multer';
import {
  createRole,
  getAllRole,
  getRoleById,
  updateRole,
  deleteRole,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createRole);
router.put('/', upload.any(), updateRole);
router.get('/:id', getRoleById);
router.get('/', getAllRole);
router.delete('/:id', deleteRole);

export default router;
