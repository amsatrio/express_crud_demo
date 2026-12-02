import { Router } from 'express';
import multer from 'multer';
import {
  createUser,
  getAllUser,
  getUserById,
  updateUser,
  deleteUser,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createUser);
router.put('/', upload.any(), updateUser);
router.get('/:id', getUserById);
router.get('/', getAllUser);
router.delete('/:id', deleteUser);

export default router;
