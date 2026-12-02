import { rateLimit } from 'express-rate-limit';
import { err } from '../utils/response.js';

const windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS) || 30 * 1000;
const limit = Number(process.env.RATE_LIMIT_MAX) || 100;

export const rateLimiter = rateLimit({
  windowMs,
  limit,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: (req, res, next, options) => {
    const resetTime = req.rateLimit?.resetTime;
    const retryAfter = resetTime
      ? Math.max(1, Math.ceil((resetTime.getTime() - Date.now()) / 1000))
      : Math.ceil(windowMs / 1000);

    res.setHeader('Retry-After', String(retryAfter));
    return err(res, req, options.statusCode, `Too many request. retry after: ${retryAfter}`);
  },
});
