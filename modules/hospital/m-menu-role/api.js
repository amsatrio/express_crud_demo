import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_menu_role']);

export const createMenuRole = handlers.create;
export const getAllMenuRole = handlers.getAll;
export const getMenuRoleById = handlers.getById;
export const updateMenuRole = handlers.update;
export const deleteMenuRole = handlers.delete;
