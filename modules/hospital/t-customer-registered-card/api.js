import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_customer_registered_card']);

export const createCustomerRegisteredCard = handlers.create;
export const getAllCustomerRegisteredCard = handlers.getAll;
export const getCustomerRegisteredCardById = handlers.getById;
export const updateCustomerRegisteredCard = handlers.update;
export const deleteCustomerRegisteredCard = handlers.delete;
