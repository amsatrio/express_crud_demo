import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['t_courier_discount']);

export const createCourierDiscount = handlers.create;
export const getAllCourierDiscount = handlers.getAll;
export const getCourierDiscountById = handlers.getById;
export const updateCourierDiscount = handlers.update;
export const deleteCourierDiscount = handlers.delete;
