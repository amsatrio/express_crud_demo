import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_customer_va']);

export const createCustomerVa = handlers.create;
export const getAllCustomerVa = handlers.getAll;
export const getCustomerVaById = handlers.getById;
export const updateCustomerVa = handlers.update;
export const deleteCustomerVa = handlers.delete;
