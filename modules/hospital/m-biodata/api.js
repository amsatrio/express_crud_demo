import { hospitalPool } from '../../../config/db.js';
import { BadRequestError } from '../../../errors/http.js';
import { ok } from '../../../utils/response.js';

const TABLE = 'm_biodata';

const SELECT_FIELDS = `
  id,
  fullname,
  mobile_phone AS mobilePhone,
  image,
  image_path AS imagePath,
  created_by AS createdBy,
  created_on AS createdOn,
  modified_by AS modifiedBy,
  modified_on AS modifiedOn,
  deleted_by AS deletedBy,
  deleted_on AS deletedOn,
  is_delete AS isDelete
`;

const COLUMNS = new Set([
  'id',
  'fullname',
  'mobile_phone',
  'image',
  'image_path',
  'created_by',
  'created_on',
  'modified_by',
  'modified_on',
  'deleted_by',
  'deleted_on',
  'is_delete',
]);

function camelToSnake(str) {
  if (!str) return str;
  return str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
}

function toNullableText(value) {
  if (value === undefined || value === null) return null;
  return String(value);
}

function parseBoolean(value) {
  if (value === undefined || value === null || value === '') return null;
  if (typeof value === 'boolean') return value;
  const normalized = String(value).toLowerCase();
  if (normalized === 'true' || normalized === '1') return true;
  if (normalized === 'false' || normalized === '0') return false;
  throw new BadRequestError('isDelete must be a boolean.');
}

function parseOptionalId(value) {
  if (value === undefined || value === null || value === '') return null;
  if (!/^\d+$/.test(String(value))) {
    throw new BadRequestError('id must be a non-negative integer.');
  }
  return Number(value);
}

function parseRequiredId(value, message) {
  if (value === undefined || value === null || value === '') {
    throw new BadRequestError(message);
  }
  if (!/^\d+$/.test(String(value))) {
    throw new BadRequestError('id must be a non-negative integer.');
  }
  return Number(value);
}

function assertMaxLength(value, max, field) {
  if (value !== undefined && value !== null && String(value).length > max) {
    throw new BadRequestError(`${field} must be at most ${max} characters.`);
  }
}

function formatDateTime(value) {
  if (value === undefined || value === null) return null;
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function toBase64(image) {
  if (image === undefined || image === null) return null;
  return Buffer.isBuffer(image) ? image.toString('base64') : Buffer.from(image).toString('base64');
}

function toEntity(row) {
  return {
    id: row.id,
    fullname: row.fullname,
    mobilePhone: row.mobilePhone,
    image: row.image === undefined || row.image === null ? null : toBase64(row.image),
    imagePath: row.imagePath,
    createdBy: row.createdBy,
    createdOn: formatDateTime(row.createdOn),
    modifiedBy: row.modifiedBy,
    modifiedOn: formatDateTime(row.modifiedOn),
    deletedBy: row.deletedBy,
    deletedOn: formatDateTime(row.deletedOn),
    isDelete: Boolean(row.isDelete),
  };
}

function toResponse(row) {
  return {
    id: row.id,
    fullname: row.fullname,
    mobilePhone: row.mobilePhone,
    image: row.image && row.image.length > 0 ? toBase64(row.image) : null,
    imagePath: row.imagePath,
    isDelete: Boolean(row.isDelete),
  };
}

// 1. CREATE
export async function createBiodata(req, res) {
  const body = req.body ?? {};
  const id = parseOptionalId(body.id);
  const fullname = toNullableText(body.fullname);
  const mobilePhone = toNullableText(body.mobilePhone);
  const imagePath = toNullableText(body.imagePath);
  const image = req.file?.buffer ?? null;

  assertMaxLength(fullname, 255, 'fullname');
  assertMaxLength(mobilePhone, 15, 'mobilePhone');
  assertMaxLength(imagePath, 255, 'imagePath');

  const [existing] = await hospitalPool.execute(
    `SELECT id FROM ${TABLE} WHERE id = ?`,
    [id ?? 0]
  );
  if (existing.length > 0) {
    throw new BadRequestError('create data error: data exists');
  }

  const query = id
    ? `
      INSERT INTO ${TABLE} (id, fullname, mobile_phone, image, image_path, created_by, created_on, is_delete)
      VALUES (?, ?, ?, ?, ?, 0, NOW(), 0)
    `
    : `
      INSERT INTO ${TABLE} (fullname, mobile_phone, image, image_path, created_by, created_on, is_delete)
      VALUES (?, ?, ?, ?, 0, NOW(), 0)
    `;

  const params = [fullname, mobilePhone, image, imagePath];
  if (id) params.unshift(id);

  await hospitalPool.execute(query, params);

  return ok(res, req);
}

// 2. READ ALL (with pagination, search, filter, sorting)
export async function getAllBiodata(req, res) {
  const {
    search = '',
    page = '0',
    size = '5',
    sort = '[]',
    filter = '[]',
  } = req.query;

  const pageInt = parseInt(page, 10);
  const sizeInt = parseInt(size, 10);

  if (Number.isNaN(pageInt) || pageInt < 0) {
    throw new BadRequestError('parse data error: page must be a non-negative integer');
  }
  if (Number.isNaN(sizeInt) || sizeInt < 1) {
    throw new BadRequestError('parse data error: size must be a positive integer');
  }

  if (search && !/^[a-zA-Z0-9\s]+$/.test(search)) {
    throw new BadRequestError('parse data error: global search must not contains special character');
  }

  let sorts;
  let filters;
  try {
    sorts = typeof sort === 'string' ? JSON.parse(sort) : sort;
  } catch (e) {
    throw new BadRequestError('parse data error: ' + e.message);
  }
  try {
    filters = typeof filter === 'string' ? JSON.parse(filter) : filter;
  } catch (e) {
    throw new BadRequestError('parse data error: ' + e.message);
  }

  if (!Array.isArray(sorts)) {
    throw new BadRequestError('parse data error: sort must be an array');
  }
  if (!Array.isArray(filters)) {
    throw new BadRequestError('parse data error: filter must be an array');
  }

  const conditions = [];
  const params = [];

  if (search) {
    conditions.push('(fullname LIKE ? OR mobile_phone LIKE ? OR image_path LIKE ?)');
    const term = `%${search}%`;
    params.push(term, term, term);
  }

  for (const f of filters) {
    if (!f || !f.id) continue;
    const key = camelToSnake(f.id);
    if (!COLUMNS.has(key)) continue;

    const matchMode = f.matchMode || f.MatchMode || 'CONTAINS';
    if (matchMode === 'EQUALS') {
      conditions.push(`${key} = ?`);
      params.push(f.value);
    } else {
      conditions.push(`${key} LIKE ?`);
      params.push(`%${f.value ?? ''}%`);
    }
  }

  const whereClause = conditions.length > 0 ? ` WHERE ${conditions.join(' AND ')}` : '';

  const [countRows] = await hospitalPool.execute(
    `SELECT COUNT(*) AS total FROM ${TABLE}${whereClause}`,
    params
  );
  const totalElements = Number(countRows[0]?.total ?? 0);

  const orderClauses = [];
  for (const s of sorts) {
    if (!s || !s.id) continue;
    const key = camelToSnake(s.id);
    if (!COLUMNS.has(key)) continue;
    const desc = s.desc === true || s.Desc === true;
    orderClauses.push(`${key} ${desc ? 'DESC' : 'ASC'}`);
  }
  const orderClause = orderClauses.length > 0 ? orderClauses.join(', ') : 'id ASC';

  const offsetVal = pageInt * sizeInt;
  const [rows] = await hospitalPool.execute(
    `SELECT ${SELECT_FIELDS} FROM ${TABLE}${whereClause} ORDER BY ${orderClause} LIMIT ? OFFSET ?`,
    [...params, sizeInt, offsetVal]
  );

  let totalPages = Math.floor(totalElements / sizeInt);
  if (totalElements % sizeInt !== 0) {
    totalPages++;
  }

  const sortInfo = {
    empty: totalElements <= 0,
    sorted: true,
    unsorted: false,
  };

  const pageable = {
    offset: offsetVal,
    pageNumber: pageInt,
    pageSize: sizeInt,
    paged: true,
    unPaged: false,
    sort: sortInfo,
  };

  const pageResponse = {
    content: rows.map(toResponse),
    pageable,
    sort: sortInfo,
    totalPages,
    totalElements,
    size: sizeInt,
    number: pageInt,
    numberOfElements: rows.length,
    last: pageInt === totalPages - 1,
    first: pageInt === 0,
    empty: totalElements <= 0,
  };

  return ok(res, req, pageResponse);
}

// 3. READ ONE
export async function getBiodataById(req, res) {
  const id = parseRequiredId(req.params.id, 'parse json error');

  const [rows] = await hospitalPool.execute(
    `SELECT ${SELECT_FIELDS} FROM ${TABLE} WHERE id = ?`,
    [id]
  );

  if (rows.length === 0) {
    throw new BadRequestError('data not found');
  }

  return ok(res, req, toEntity(rows[0]));
}

// 4. UPDATE (full replace, id comes from the body)
export async function updateBiodata(req, res) {
  const body = req.body ?? {};
  const id = parseRequiredId(body.id, 'update data error: invalid payload');
  const image = req.file?.buffer ?? null;
  const isDelete = parseBoolean(body.isDelete);

  const [rows] = await hospitalPool.execute(
    `SELECT ${SELECT_FIELDS} FROM ${TABLE} WHERE id = ?`,
    [id]
  );

  if (rows.length === 0) {
    throw new BadRequestError('update data error: data not found');
  }

  const existing = rows[0];
  const fullname = body.fullname === undefined || body.fullname === null
    ? existing.fullname
    : String(body.fullname);
  const mobilePhone = body.mobilePhone === undefined || body.mobilePhone === null
    ? existing.mobilePhone
    : String(body.mobilePhone);
  const imagePath = body.imagePath === undefined || body.imagePath === null
    ? existing.imagePath
    : String(body.imagePath);

  assertMaxLength(fullname, 255, 'fullname');
  assertMaxLength(mobilePhone, 15, 'mobilePhone');
  assertMaxLength(imagePath, 255, 'imagePath');

  const deleted = isDelete === true;
  const deletedBy = deleted ? 0 : existing.deletedBy;
  const deletedOn = deleted ? new Date() : existing.deletedOn;
  const isDeleteValue = deleted || Boolean(existing.isDelete) ? 1 : 0;

  const query = `
    UPDATE ${TABLE}
    SET fullname = ?, mobile_phone = ?, image = ?, image_path = ?,
        modified_by = 0, modified_on = NOW(), deleted_by = ?, deleted_on = ?, is_delete = ?
    WHERE id = ?
  `;

  await hospitalPool.execute(query, [
    fullname,
    mobilePhone,
    image,
    imagePath,
    deletedBy,
    deletedOn,
    isDeleteValue,
    id,
  ]);

  return ok(res, req);
}

// 5. DELETE (hard delete)
export async function deleteBiodata(req, res) {
  const id = parseRequiredId(req.params.id, 'parse data error');

  const [result] = await hospitalPool.execute(
    `DELETE FROM ${TABLE} WHERE id = ?`,
    [id]
  );

  if (result.affectedRows === 0) {
    throw new BadRequestError('delete data error: data not found');
  }

  return ok(res, req);
}
