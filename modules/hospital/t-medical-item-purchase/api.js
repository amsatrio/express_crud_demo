import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_medical_item_purchase']);

export const createMedicalItemPurchase = handlers.create;
export const getAllMedicalItemPurchase = handlers.getAll;
export const getMedicalItemPurchaseById = handlers.getById;
export const updateMedicalItemPurchase = handlers.update;
export const deleteMedicalItemPurchase = handlers.delete;
