import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_menu']);

export const createMenu = handlers.create;
export const getAllMenu = handlers.getAll;
export const getMenuById = handlers.getById;
export const updateMenu = handlers.update;
export const deleteMenu = handlers.delete;
