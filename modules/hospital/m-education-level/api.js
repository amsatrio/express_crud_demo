import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_education_level']);

export const createEducationLevel = handlers.create;
export const getAllEducationLevel = handlers.getAll;
export const getEducationLevelById = handlers.getById;
export const updateEducationLevel = handlers.update;
export const deleteEducationLevel = handlers.delete;
