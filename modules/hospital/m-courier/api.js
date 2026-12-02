import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_courier']);

export const createCourier = handlers.create;
export const getAllCourier = handlers.getAll;
export const getCourierById = handlers.getById;
export const updateCourier = handlers.update;
export const deleteCourier = handlers.delete;
