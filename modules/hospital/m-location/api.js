import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_location']);

export const createLocation = handlers.create;
export const getAllLocation = handlers.getAll;
export const getLocationById = handlers.getById;
export const updateLocation = handlers.update;
export const deleteLocation = handlers.delete;
