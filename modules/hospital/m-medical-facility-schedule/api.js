import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_medical_facility_schedule']);

export const createMedicalFacilitySchedule = handlers.create;
export const getAllMedicalFacilitySchedule = handlers.getAll;
export const getMedicalFacilityScheduleById = handlers.getById;
export const updateMedicalFacilitySchedule = handlers.update;
export const deleteMedicalFacilitySchedule = handlers.delete;
