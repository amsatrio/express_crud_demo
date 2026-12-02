import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_biodata']);

export const createBiodata = handlers.create;
export const getAllBiodata = handlers.getAll;
export const getBiodataById = handlers.getById;
export const updateBiodata = handlers.update;
export const deleteBiodata = handlers.delete;
