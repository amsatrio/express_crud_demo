import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_admin']);

export const createAdmin = handlers.create;
export const getAllAdmin = handlers.getAll;
export const getAdminById = handlers.getById;
export const updateAdmin = handlers.update;
export const deleteAdmin = handlers.delete;
