import { Router } from 'express';
import multer from 'multer';
import {
  createBiodataAttachment,
  getAllBiodataAttachment,
  getBiodataAttachmentById,
  updateBiodataAttachment,
  deleteBiodataAttachment,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const router = Router();

router.post('/', upload.any(), createBiodataAttachment);
router.put('/', upload.any(), updateBiodataAttachment);
router.get('/:id', getBiodataAttachmentById);
router.get('/', getAllBiodataAttachment);
router.delete('/:id', deleteBiodataAttachment);

export default router;
