import { Router } from 'express';
import multer from 'multer';
import {
  createToken,
  getAllToken,
  getTokenById,
  updateToken,
  deleteToken,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createToken);
router.put('/', upload.any(), updateToken);
router.get('/:id', getTokenById);
router.get('/', getAllToken);
router.delete('/:id', deleteToken);

export default router;
