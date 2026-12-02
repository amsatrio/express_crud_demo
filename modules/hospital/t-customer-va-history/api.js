import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_customer_va_history']);

export const createCustomerVaHistory = handlers.create;
export const getAllCustomerVaHistory = handlers.getAll;
export const getCustomerVaHistoryById = handlers.getById;
export const updateCustomerVaHistory = handlers.update;
export const deleteCustomerVaHistory = handlers.delete;
