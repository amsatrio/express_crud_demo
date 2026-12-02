import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_customer_member']);

export const createCustomerMember = handlers.create;
export const getAllCustomerMember = handlers.getAll;
export const getCustomerMemberById = handlers.getById;
export const updateCustomerMember = handlers.update;
export const deleteCustomerMember = handlers.delete;
