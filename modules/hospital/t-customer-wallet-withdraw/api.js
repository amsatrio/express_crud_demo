import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_customer_wallet_withdraw']);

export const createCustomerWalletWithdraw = handlers.create;
export const getAllCustomerWalletWithdraw = handlers.getAll;
export const getCustomerWalletWithdrawById = handlers.getById;
export const updateCustomerWalletWithdraw = handlers.update;
export const deleteCustomerWalletWithdraw = handlers.delete;
