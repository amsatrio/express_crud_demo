import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_medical_item_segmentation']);

export const createMedicalItemSegmentation = handlers.create;
export const getAllMedicalItemSegmentation = handlers.getAll;
export const getMedicalItemSegmentationById = handlers.getById;
export const updateMedicalItemSegmentation = handlers.update;
export const deleteMedicalItemSegmentation = handlers.delete;
