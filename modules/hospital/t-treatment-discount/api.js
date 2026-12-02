import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_treatment_discount']);

export const createTreatmentDiscount = handlers.create;
export const getAllTreatmentDiscount = handlers.getAll;
export const getTreatmentDiscountById = handlers.getById;
export const updateTreatmentDiscount = handlers.update;
export const deleteTreatmentDiscount = handlers.delete;
