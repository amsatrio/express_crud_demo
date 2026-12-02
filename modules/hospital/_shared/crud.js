import { hospitalPool } from '../../../config/db.js';
import { BadRequestError } from '../../../errors/http.js';
import { ok } from '../../../utils/response.js';

const AUDIT_COLUMNS = new Set([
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

function pad(value) {
  return String(value).padStart(2, '0');
}

function formatDate(value) {
  if (value === undefined || value === null) return null;
  if (typeof value === 'string') return value.slice(0, 10);
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function formatDateTime(value) {
  if (value === undefined || value === null) return null;
  if (typeof value === 'string') return value;
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function toBase64(value) {
  if (value === undefined || value === null) return null;
  if (Buffer.isBuffer(value)) return value.length > 0 ? value.toString('base64') : null;
  return Buffer.from(value).toString('base64');
}

function parseBoolean(value, field) {
  if (value === undefined || value === null || value === '') return null;
  if (typeof value === 'boolean') return value;
  const normalized = String(value).toLowerCase();
  if (normalized === 'true' || normalized === '1') return true;
  if (normalized === 'false' || normalized === '0') return false;
  throw new BadRequestError(`${field} must be a boolean.`);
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

function assertMaxLength(value, field) {
  if (value === undefined || value === null) return;
  if (field.maxLength && String(value).length > field.maxLength) {
    throw new BadRequestError(`${field.field} must be at most ${field.maxLength} characters.`);
  }
}

function parseInteger(value, field) {
  if (typeof value === 'number') {
    if (!Number.isInteger(value)) {
      throw new BadRequestError(`${field.field} must be an integer.`);
    }
    return value;
  }
  if (!/^-?\d+$/.test(String(value))) {
    throw new BadRequestError(`${field.field} must be an integer.`);
  }
  return Number(value);
}

function parseInput(field, raw) {
  if (raw === undefined) return undefined;
  if (raw === null || raw === '') return null;

  switch (field.type) {
    case 'boolean':
      return parseBoolean(raw, field.field);
    case 'integer':
      return parseInteger(raw, field);
    case 'blob':
      return Buffer.from(String(raw), 'base64');
    default: {
      const value = String(raw);
      assertMaxLength(value, field);
      return value;
    }
  }
}

function convertOut(field, value) {
  if (value === undefined || value === null) return null;

  switch (field.type) {
    case 'boolean':
      return Boolean(value);
    case 'integer': {
      const number = typeof value === 'number' ? value : Number(value);
      return Number.isFinite(number) ? number : value;
    }
    case 'date':
      return formatDate(value);
    case 'datetime':
      return formatDateTime(value);
    case 'blob':
      return toBase64(value);
    default:
      return value;
  }
}

function getUploadedFile(req, fieldName) {
  if (req.file && req.file.fieldname === fieldName) {
    return req.file.buffer;
  }
  if (!Array.isArray(req.files)) return undefined;
  const file = req.files.find((item) => item.fieldname === fieldName);
  return file ? file.buffer : undefined;
}

function toEntity(row, fields) {
  const entity = {};
  for (const field of fields) {
    entity[field.field] = convertOut(field, row[field.column]);
  }
  return entity;
}

function toResponse(row, fields) {
  const entity = {};
  for (const field of fields) {
    entity[field.field] = convertOut(field, row[field.column]);
  }
  return entity;
}

function parseArray(value, name) {
  let parsed;
  try {
    parsed = typeof value === 'string' ? JSON.parse(value) : value;
  } catch (error) {
    throw new BadRequestError(`parse data error: ${error.message}`);
  }
  if (!Array.isArray(parsed)) {
    throw new BadRequestError(`parse data error: ${name} must be an array`);
  }
  return parsed;
}

export function createHandlers(config) {
  const { table, fields } = config;
  const columns = new Set(fields.map((field) => field.column));
  const businessFields = fields.filter(
    (field) => field.column !== 'id' && !AUDIT_COLUMNS.has(field.column)
  );
  const fieldByJson = new Map(fields.map((field) => [field.field, field]));
  const responseFields = config.responseFields
    .map((name) => fieldByJson.get(name))
    .filter(Boolean);
  const searchColumns = (config.searchFields ?? [])
    .map((name) => (columns.has(name) ? name : camelToSnake(name)))
    .filter((column) => columns.has(column));
  const selectColumns = fields.map((field) => field.column).join(', ');

  async function create(req, res) {
    const body = req.body ?? {};
    const id = parseOptionalId(body.id);

    if (id) {
      const [existing] = await hospitalPool.execute(
        `SELECT id FROM ${table} WHERE id = ?`,
        [id]
      );
      if (existing.length > 0) {
        throw new BadRequestError('create data error: data exists');
      }
    }

    const insertColumns = [];
    const placeholders = [];
    const params = [];

    if (id) {
      insertColumns.push('id');
      placeholders.push('?');
      params.push(id);
    }

    for (const field of businessFields) {
      insertColumns.push(field.column);
      placeholders.push('?');

      if (field.type === 'blob') {
        const uploaded = getUploadedFile(req, field.field);
        if (uploaded !== undefined) {
          params.push(uploaded);
        } else {
          const value = parseInput(field, body[field.field]);
          params.push(value === undefined ? null : value);
        }
      } else {
        const value = parseInput(field, body[field.field]);
        params.push(value === undefined ? null : value);
      }
    }

    insertColumns.push('created_by', 'created_on', 'is_delete');
    placeholders.push('?', 'NOW()', '?');
    params.push(0, 0);

    await hospitalPool.execute(
      `INSERT INTO ${table} (${insertColumns.join(', ')}) VALUES (${placeholders.join(', ')})`,
      params
    );

    return ok(res, req);
  }

  async function getAll(req, res) {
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

    const sorts = parseArray(sort, 'sort');
    const filters = parseArray(filter, 'filter');

    const conditions = [];
    const params = [];

    if (search && searchColumns.length > 0) {
      conditions.push(`(${searchColumns.map((column) => `${column} LIKE ?`).join(' OR ')})`);
      const term = `%${search}%`;
      for (const column of searchColumns) {
        params.push(term);
      }
    }

    for (const item of filters) {
      if (!item || !item.id) continue;
      const key = camelToSnake(item.id);
      if (!columns.has(key)) continue;

      const mode = String(item.matchMode || item.MatchMode || 'CONTAINS').toUpperCase();
      const value = item.value;

      switch (mode) {
        case 'EQUALS':
          conditions.push(`${key} = ?`);
          params.push(value);
          break;
        case 'NOT':
          conditions.push(`${key} <> ?`);
          params.push(value);
          break;
        case 'LESS_THAN':
          conditions.push(`${key} < ?`);
          params.push(value);
          break;
        case 'GREATER_THAN':
          conditions.push(`${key} > ?`);
          params.push(value);
          break;
        case 'BETWEEN':
          if (Array.isArray(value) && value.length >= 2) {
            conditions.push(`${key} BETWEEN ? AND ?`);
            params.push(value[0], value[1]);
          }
          break;
        case 'STARTS_WITH':
          conditions.push(`${key} LIKE ?`);
          params.push(`${value ?? ''}%`);
          break;
        case 'ENDS_WITH':
          conditions.push(`${key} LIKE ?`);
          params.push(`%${value ?? ''}`);
          break;
        default:
          conditions.push(`${key} LIKE ?`);
          params.push(`%${value ?? ''}%`);
          break;
      }
    }

    const whereClause = conditions.length > 0 ? ` WHERE ${conditions.join(' AND ')}` : '';

    const [countRows] = await hospitalPool.execute(
      `SELECT COUNT(*) AS total FROM ${table}${whereClause}`,
      params
    );
    const totalElements = Number(countRows[0]?.total ?? 0);

    const orderClauses = [];
    for (const item of sorts) {
      if (!item || !item.id) continue;
      const key = camelToSnake(item.id);
      if (!columns.has(key)) continue;
      const desc = item.desc === true || item.Desc === true;
      orderClauses.push(`${key} ${desc ? 'DESC' : 'ASC'}`);
    }
    const orderClause = orderClauses.length > 0 ? orderClauses.join(', ') : 'id ASC';

    const offsetVal = pageInt * sizeInt;
    const [rows] = await hospitalPool.execute(
      `SELECT ${selectColumns} FROM ${table}${whereClause} ORDER BY ${orderClause} LIMIT ? OFFSET ?`,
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
      content: rows.map((row) => toResponse(row, responseFields)),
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

  async function getById(req, res) {
    const id = parseRequiredId(req.params.id, 'parse json error');

    const [rows] = await hospitalPool.execute(
      `SELECT ${selectColumns} FROM ${table} WHERE id = ?`,
      [id]
    );

    if (rows.length === 0) {
      throw new BadRequestError('data not found');
    }

    return ok(res, req, toEntity(rows[0], fields));
  }

  async function update(req, res) {
    const body = req.body ?? {};
    const id = parseRequiredId(body.id, 'update data error: invalid payload');

    const [rows] = await hospitalPool.execute(
      `SELECT ${selectColumns} FROM ${table} WHERE id = ?`,
      [id]
    );

    if (rows.length === 0) {
      throw new BadRequestError('update data error: data not found');
    }

    const existing = rows[0];
    const parsedDelete = parseBoolean(body.isDelete, 'isDelete');
    const deleted = parsedDelete === true;
    const deletedBy = deleted ? 0 : existing.deleted_by;
    const deletedOn = deleted ? new Date() : existing.deleted_on;
    const isDeleteValue = deleted || Boolean(existing.is_delete) ? 1 : 0;

    const sets = [];
    const params = [];

    for (const field of businessFields) {
      sets.push(`${field.column} = ?`);

      if (field.type === 'blob') {
        const uploaded = getUploadedFile(req, field.field);
        if (uploaded !== undefined) {
          params.push(uploaded);
        } else {
          const value = parseInput(field, body[field.field]);
          params.push(value === undefined ? null : value);
        }
      } else if (body[field.field] === undefined) {
        params.push(existing[field.column]);
      } else {
        params.push(parseInput(field, body[field.field]));
      }
    }

    sets.push('modified_by = 0', 'modified_on = NOW()', 'deleted_by = ?', 'deleted_on = ?', 'is_delete = ?');
    params.push(deletedBy, deletedOn, isDeleteValue, id);

    await hospitalPool.execute(
      `UPDATE ${table} SET ${sets.join(', ')} WHERE id = ?`,
      params
    );

    return ok(res, req);
  }

  async function remove(req, res) {
    const id = parseRequiredId(req.params.id, 'parse data error');

    const [result] = await hospitalPool.execute(
      `DELETE FROM ${table} WHERE id = ?`,
      [id]
    );

    if (result.affectedRows === 0) {
      throw new BadRequestError('delete data error: data not found');
    }

    return ok(res, req);
  }

  return {
    create,
    getAll,
    getById,
    update,
    delete: remove,
  };
}
