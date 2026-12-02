import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_medical_facility_category']);

export const createMedicalFacilityCategory = handlers.create;
export const getAllMedicalFacilityCategory = handlers.getAll;
export const getMedicalFacilityCategoryById = handlers.getById;
export const updateMedicalFacilityCategory = handlers.update;
export const deleteMedicalFacilityCategory = handlers.delete;
