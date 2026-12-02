import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_medical_facility']);

export const createMedicalFacility = handlers.create;
export const getAllMedicalFacility = handlers.getAll;
export const getMedicalFacilityById = handlers.getById;
export const updateMedicalFacility = handlers.update;
export const deleteMedicalFacility = handlers.delete;
