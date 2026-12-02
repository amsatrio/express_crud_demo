import { randomBytes, timingSafeEqual } from 'node:crypto';
import { ForbiddenError } from '../errors/http.js';

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

function readCookie(header, name) {
  if (!header) return null;
  for (const part of header.split(';')) {
    const index = part.indexOf('=');
    if (index === -1) continue;
    const key = part.slice(0, index).trim();
    if (key === name) {
      return decodeURIComponent(part.slice(index + 1).trim());
    }
  }
  return null;
}

function parseBoolean(value, fallback) {
  if (value === undefined || value === null || value === '') return fallback;
  return ['1', 'true', 'yes', 'on'].includes(String(value).toLowerCase());
}

function safeEqual(a, b) {
  const aBuffer = Buffer.from(String(a));
  const bBuffer = Buffer.from(String(b));
  return aBuffer.length === bBuffer.length && timingSafeEqual(aBuffer, bBuffer);
}

export function csrf(options = {}) {
  const secureOption = options.secure ?? parseBoolean(process.env.CSRF_COOKIE_SECURE, null);
  const cookieNameOption = options.cookieName ?? process.env.CSRF_COOKIE_NAME ?? null;
  const headerName = options.headerName ?? process.env.CSRF_HEADER_NAME ?? 'X-Csrf-Token';

  return function csrfMiddleware(req, res, next) {
    const secure = secureOption ?? Boolean(req.secure);
    const cookieName = cookieNameOption ?? (secure ? '__Host-csrf_' : 'csrf_');
    const cookieOptions = {
      httpOnly: false,
      secure,
      sameSite: 'lax',
      path: '/',
    };

    let token = readCookie(req.headers.cookie, cookieName);

    if (!token) {
      token = randomBytes(32).toString('hex');
      res.cookie(cookieName, token, cookieOptions);
    }

    if (SAFE_METHODS.has(req.method)) {
      return next();
    }

    const provided = req.get(headerName);
    if (!provided || !safeEqual(provided, token)) {
      return next(new ForbiddenError('invalid csrf token'));
    }

    return next();
  };
}
