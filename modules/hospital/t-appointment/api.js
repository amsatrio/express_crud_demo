import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_appointment']);

export const createAppointment = handlers.create;
export const getAllAppointment = handlers.getAll;
export const getAppointmentById = handlers.getById;
export const updateAppointment = handlers.update;
export const deleteAppointment = handlers.delete;
