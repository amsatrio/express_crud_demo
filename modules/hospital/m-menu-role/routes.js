import { Router } from 'express';
import multer from 'multer';
import {
  createMenuRole,
  getAllMenuRole,
  getMenuRoleById,
  updateMenuRole,
  deleteMenuRole,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createMenuRole);
router.put('/', upload.any(), updateMenuRole);
router.get('/:id', getMenuRoleById);
router.get('/', getAllMenuRole);
router.delete('/:id', deleteMenuRole);

export default router;
