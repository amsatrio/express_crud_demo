import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_role']);

export const createRole = handlers.create;
export const getAllRole = handlers.getAll;
export const getRoleById = handlers.getById;
export const updateRole = handlers.update;
export const deleteRole = handlers.delete;
