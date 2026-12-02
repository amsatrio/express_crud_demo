import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_reset_password']);

export const createResetPassword = handlers.create;
export const getAllResetPassword = handlers.getAll;
export const getResetPasswordById = handlers.getById;
export const updateResetPassword = handlers.update;
export const deleteResetPassword = handlers.delete;
