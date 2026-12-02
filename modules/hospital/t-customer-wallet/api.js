import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_customer_wallet']);

export const createCustomerWallet = handlers.create;
export const getAllCustomerWallet = handlers.getAll;
export const getCustomerWalletById = handlers.getById;
export const updateCustomerWallet = handlers.update;
export const deleteCustomerWallet = handlers.delete;
