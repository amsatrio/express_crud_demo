import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_current_doctor_specialization']);

export const createCurrentDoctorSpecialization = handlers.create;
export const getAllCurrentDoctorSpecialization = handlers.getAll;
export const getCurrentDoctorSpecializationById = handlers.getById;
export const updateCurrentDoctorSpecialization = handlers.update;
export const deleteCurrentDoctorSpecialization = handlers.delete;
