import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_customer_relation']);

export const createCustomerRelation = handlers.create;
export const getAllCustomerRelation = handlers.getAll;
export const getCustomerRelationById = handlers.getById;
export const updateCustomerRelation = handlers.update;
export const deleteCustomerRelation = handlers.delete;
