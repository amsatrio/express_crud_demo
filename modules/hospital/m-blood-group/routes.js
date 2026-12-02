import { Router } from 'express';
import multer from 'multer';
import {
  createBloodGroup,
  getAllBloodGroup,
  getBloodGroupById,
  updateBloodGroup,
  deleteBloodGroup,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createBloodGroup);
router.put('/', upload.any(), updateBloodGroup);
router.get('/:id', getBloodGroupById);
router.get('/', getAllBloodGroup);
router.delete('/:id', deleteBloodGroup);

export default router;
