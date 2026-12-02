import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_customer_custom_nominal']);

export const createCustomerCustomNominal = handlers.create;
export const getAllCustomerCustomNominal = handlers.getAll;
export const getCustomerCustomNominalById = handlers.getById;
export const updateCustomerCustomNominal = handlers.update;
export const deleteCustomerCustomNominal = handlers.delete;
