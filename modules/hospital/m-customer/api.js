import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_customer']);

export const createCustomer = handlers.create;
export const getAllCustomer = handlers.getAll;
export const getCustomerById = handlers.getById;
export const updateCustomer = handlers.update;
export const deleteCustomer = handlers.delete;
