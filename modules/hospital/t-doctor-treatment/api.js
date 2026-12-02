import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_doctor_treatment']);

export const createDoctorTreatment = handlers.create;
export const getAllDoctorTreatment = handlers.getAll;
export const getDoctorTreatmentById = handlers.getById;
export const updateDoctorTreatment = handlers.update;
export const deleteDoctorTreatment = handlers.delete;
