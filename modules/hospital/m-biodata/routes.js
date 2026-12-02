import { Router } from 'express';
import multer from 'multer';
import {
  createBiodata,
  getAllBiodata,
  getBiodataById,
  updateBiodata,
  deleteBiodata,
} from './api.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

const mBiodataRouter = Router();

mBiodataRouter.post('/', upload.single('image'), createBiodata);
mBiodataRouter.put('/', upload.single('image'), updateBiodata);
mBiodataRouter.get('/:id', getBiodataById);
mBiodataRouter.get('/', getAllBiodata);
mBiodataRouter.delete('/:id', deleteBiodata);

export default mBiodataRouter;
