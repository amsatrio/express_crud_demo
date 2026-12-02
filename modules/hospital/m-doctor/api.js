import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_doctor']);

export const createDoctor = handlers.create;
export const getAllDoctor = handlers.getAll;
export const getDoctorById = handlers.getById;
export const updateDoctor = handlers.update;
export const deleteDoctor = handlers.delete;
