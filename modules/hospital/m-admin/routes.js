import { Router } from 'express';
import multer from 'multer';
import {
  createAdmin,
  getAllAdmin,
  getAdminById,
  updateAdmin,
  deleteAdmin,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createAdmin);
router.put('/', upload.any(), updateAdmin);
router.get('/:id', getAdminById);
router.get('/', getAllAdmin);
router.delete('/:id', deleteAdmin);

export default router;
