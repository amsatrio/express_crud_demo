import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_courier_type']);

export const createCourierType = handlers.create;
export const getAllCourierType = handlers.getAll;
export const getCourierTypeById = handlers.getById;
export const updateCourierType = handlers.update;
export const deleteCourierType = handlers.delete;
