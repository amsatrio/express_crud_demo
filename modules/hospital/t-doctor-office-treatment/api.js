import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_doctor_office_treatment']);

export const createDoctorOfficeTreatment = handlers.create;
export const getAllDoctorOfficeTreatment = handlers.getAll;
export const getDoctorOfficeTreatmentById = handlers.getById;
export const updateDoctorOfficeTreatment = handlers.update;
export const deleteDoctorOfficeTreatment = handlers.delete;
