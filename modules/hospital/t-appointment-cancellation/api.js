import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_appointment_cancellation']);

export const createAppointmentCancellation = handlers.create;
export const getAllAppointmentCancellation = handlers.getAll;
export const getAppointmentCancellationById = handlers.getById;
export const updateAppointmentCancellation = handlers.update;
export const deleteAppointmentCancellation = handlers.delete;
