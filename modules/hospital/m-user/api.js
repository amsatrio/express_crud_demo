import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_user']);

export const createUser = handlers.create;
export const getAllUser = handlers.getAll;
export const getUserById = handlers.getById;
export const updateUser = handlers.update;
export const deleteUser = handlers.delete;
