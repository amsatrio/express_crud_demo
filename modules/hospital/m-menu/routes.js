import { Router } from 'express';
import multer from 'multer';
import {
  createMenu,
  getAllMenu,
  getMenuById,
  updateMenu,
  deleteMenu,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createMenu);
router.put('/', upload.any(), updateMenu);
router.get('/:id', getMenuById);
router.get('/', getAllMenu);
router.delete('/:id', deleteMenu);

export default router;
