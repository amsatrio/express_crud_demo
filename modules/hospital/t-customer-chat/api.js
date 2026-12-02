import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_customer_chat']);

export const createCustomerChat = handlers.create;
export const getAllCustomerChat = handlers.getAll;
export const getCustomerChatById = handlers.getById;
export const updateCustomerChat = handlers.update;
export const deleteCustomerChat = handlers.delete;
