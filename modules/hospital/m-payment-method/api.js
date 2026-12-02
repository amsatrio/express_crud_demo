import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_payment_method']);

export const createPaymentMethod = handlers.create;
export const getAllPaymentMethod = handlers.getAll;
export const getPaymentMethodById = handlers.getById;
export const updatePaymentMethod = handlers.update;
export const deletePaymentMethod = handlers.delete;
