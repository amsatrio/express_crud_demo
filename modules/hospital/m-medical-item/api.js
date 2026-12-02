import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_medical_item']);

export const createMedicalItem = handlers.create;
export const getAllMedicalItem = handlers.getAll;
export const getMedicalItemById = handlers.getById;
export const updateMedicalItem = handlers.update;
export const deleteMedicalItem = handlers.delete;
