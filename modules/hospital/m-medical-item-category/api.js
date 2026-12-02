import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_medical_item_category']);

export const createMedicalItemCategory = handlers.create;
export const getAllMedicalItemCategory = handlers.getAll;
export const getMedicalItemCategoryById = handlers.getById;
export const updateMedicalItemCategory = handlers.update;
export const deleteMedicalItemCategory = handlers.delete;
