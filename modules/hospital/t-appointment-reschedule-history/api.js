import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_appointment_reschedule_history']);

export const createAppointmentRescheduleHistory = handlers.create;
export const getAllAppointmentRescheduleHistory = handlers.getAll;
export const getAppointmentRescheduleHistoryById = handlers.getById;
export const updateAppointmentRescheduleHistory = handlers.update;
export const deleteAppointmentRescheduleHistory = handlers.delete;
