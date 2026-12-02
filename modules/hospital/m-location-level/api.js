import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_location_level']);

export const createLocationLevel = handlers.create;
export const getAllLocationLevel = handlers.getAll;
export const getLocationLevelById = handlers.getById;
export const updateLocationLevel = handlers.update;
export const deleteLocationLevel = handlers.delete;
