import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_doctor_education']);

export const createDoctorEducation = handlers.create;
export const getAllDoctorEducation = handlers.getAll;
export const getDoctorEducationById = handlers.getById;
export const updateDoctorEducation = handlers.update;
export const deleteDoctorEducation = handlers.delete;
