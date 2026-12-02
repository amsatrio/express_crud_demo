import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_doctor_office']);

export const createDoctorOffice = handlers.create;
export const getAllDoctorOffice = handlers.getAll;
export const getDoctorOfficeById = handlers.getById;
export const updateDoctorOffice = handlers.update;
export const deleteDoctorOffice = handlers.delete;
