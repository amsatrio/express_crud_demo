import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_wallet_default_nominal']);

export const createWalletDefaultNominal = handlers.create;
export const getAllWalletDefaultNominal = handlers.getAll;
export const getWalletDefaultNominalById = handlers.getById;
export const updateWalletDefaultNominal = handlers.update;
export const deleteWalletDefaultNominal = handlers.delete;
