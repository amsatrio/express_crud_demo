import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_bank']);

export const createBank = handlers.create;
export const getAllBank = handlers.getAll;
export const getBankById = handlers.getById;
export const updateBank = handlers.update;
export const deleteBank = handlers.delete;
