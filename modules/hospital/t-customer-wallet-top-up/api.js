import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_customer_wallet_top_up']);

export const createCustomerWalletTopUp = handlers.create;
export const getAllCustomerWalletTopUp = handlers.getAll;
export const getCustomerWalletTopUpById = handlers.getById;
export const updateCustomerWalletTopUp = handlers.update;
export const deleteCustomerWalletTopUp = handlers.delete;
