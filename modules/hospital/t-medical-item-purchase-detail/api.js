import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_medical_item_purchase_detail']);

export const createMedicalItemPurchaseDetail = handlers.create;
export const getAllMedicalItemPurchaseDetail = handlers.getAll;
export const getMedicalItemPurchaseDetailById = handlers.getById;
export const updateMedicalItemPurchaseDetail = handlers.update;
export const deleteMedicalItemPurchaseDetail = handlers.delete;
