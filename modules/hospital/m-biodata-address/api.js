import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_biodata_address']);

export const createBiodataAddress = handlers.create;
export const getAllBiodataAddress = handlers.getAll;
export const getBiodataAddressById = handlers.getById;
export const updateBiodataAddress = handlers.update;
export const deleteBiodataAddress = handlers.delete;
