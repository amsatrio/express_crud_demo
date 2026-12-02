import { createHandlers } from '../_shared/crud.js';
import { TABLES } from '../_shared/registry.js';

const handlers = createHandlers(TABLES['m_biodata_attachment']);

export const createBiodataAttachment = handlers.create;
export const getAllBiodataAttachment = handlers.getAll;
export const getBiodataAttachmentById = handlers.getById;
export const updateBiodataAttachment = handlers.update;
export const deleteBiodataAttachment = handlers.delete;
