import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_blood_group']);

export const createBloodGroup = handlers.create;
export const getAllBloodGroup = handlers.getAll;
export const getBloodGroupById = handlers.getById;
export const updateBloodGroup = handlers.update;
export const deleteBloodGroup = handlers.delete;
