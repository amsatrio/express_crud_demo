import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_doctor_office_schedule']);

export const createDoctorOfficeSchedule = handlers.create;
export const getAllDoctorOfficeSchedule = handlers.getAll;
export const getDoctorOfficeScheduleById = handlers.getById;
export const updateDoctorOfficeSchedule = handlers.update;
export const deleteDoctorOfficeSchedule = handlers.delete;
