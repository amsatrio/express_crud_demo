import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_appointment_done']);

export const createAppointmentDone = handlers.create;
export const getAllAppointmentDone = handlers.getAll;
export const getAppointmentDoneById = handlers.getById;
export const updateAppointmentDone = handlers.update;
export const deleteAppointmentDone = handlers.delete;
