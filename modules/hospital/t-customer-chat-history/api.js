import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_customer_chat_history']);

export const createCustomerChatHistory = handlers.create;
export const getAllCustomerChatHistory = handlers.getAll;
export const getCustomerChatHistoryById = handlers.getById;
export const updateCustomerChatHistory = handlers.update;
export const deleteCustomerChatHistory = handlers.delete;
