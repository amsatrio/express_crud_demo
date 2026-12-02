import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_doctor_office_treatment_price']);

export const createDoctorOfficeTreatmentPrice = handlers.create;
export const getAllDoctorOfficeTreatmentPrice = handlers.getAll;
export const getDoctorOfficeTreatmentPriceById = handlers.getById;
export const updateDoctorOfficeTreatmentPrice = handlers.update;
export const deleteDoctorOfficeTreatmentPrice = handlers.delete;
