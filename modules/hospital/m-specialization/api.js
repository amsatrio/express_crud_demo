import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_specialization']);

export const createSpecialization = handlers.create;
export const getAllSpecialization = handlers.getAll;
export const getSpecializationById = handlers.getById;
export const updateSpecialization = handlers.update;
export const deleteSpecialization = handlers.delete;
