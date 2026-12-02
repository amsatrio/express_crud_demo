import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_token']);

export const createToken = handlers.create;
export const getAllToken = handlers.getAll;
export const getTokenById = handlers.getById;
export const updateToken = handlers.update;
export const deleteToken = handlers.delete;
