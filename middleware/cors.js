import cors from 'cors';

function parseOrigins(raw) {
  if (!raw || !raw.trim()) return '*';
  const origins = raw
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
  if (origins.length === 0 || origins.includes('*')) return '*';
  return origins;
}

const allowedOrigins = parseOrigins(process.env.CORS_ALLOW_ORIGINS);

export const corsMiddleware = cors({
  origin: allowedOrigins,
  methods: ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Origin', 'Content-Type', 'Accept', 'Authorization', 'X-Csrf-Token'],
  exposedHeaders: ['X-Request-Id', 'Retry-After'],
  credentials: false,
  maxAge: 3600,
});
