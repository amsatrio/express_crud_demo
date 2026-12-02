import 'dotenv/config';
import fs from 'node:fs';
import http from 'node:http';
import https from 'node:https';
import path from 'node:path';
import express from 'express';
import { hospitalPool } from './config/db.js';
import helloWorldRouter from './modules/helloworld/routes.js';
import { requestId } from './middleware/requestId.js';
import { securityHeaders } from './middleware/securityHeaders.js';
import { corsMiddleware } from './middleware/cors.js';
import { csrf } from './middleware/csrf.js';
import { rateLimiter } from './middleware/rateLimiter.js';
import { notFound } from './middleware/notFound.js';
import { errorHandler } from './middleware/errorHandler.js';
import hospitalRouter from './modules/hospital/routes.js';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './docs/swagger.js';

const app = express();
const PORT = Number(process.env.SERVER_PORT || process.env.PORT) || 3000;
const HOST = process.env.SERVER_HOST || process.env.HOST || '127.0.0.1';
const CERT_PATH = process.env.SERVER_CERT || process.env.SSL_CERT;
const CERT_KEY_PATH = process.env.SERVER_CERT_KEY || process.env.SSL_KEY;

function resolvePath(filePath) {
  return path.isAbsolute(filePath) ? filePath : path.resolve(process.cwd(), filePath);
}

function createServer() {
  if (!CERT_PATH || !CERT_KEY_PATH) {
    return { server: http.createServer(app), protocol: 'http' };
  }

  const certFile = resolvePath(CERT_PATH);
  const keyFile = resolvePath(CERT_KEY_PATH);

  if (!fs.existsSync(certFile) || !fs.existsSync(keyFile)) {
    console.warn(`TLS certificate or key not found (${certFile}, ${keyFile}); falling back to HTTP`);
    return { server: http.createServer(app), protocol: 'http' };
  }

  try {
    const server = https.createServer(
      { cert: fs.readFileSync(certFile), key: fs.readFileSync(keyFile) },
      app
    );
    return { server, protocol: 'https' };
  } catch (error) {
    console.warn(`Failed to initialize TLS (${error.message}); falling back to HTTP`);
    return { server: http.createServer(app), protocol: 'http' };
  }
}

// 1. Request correlation
app.use(requestId);

// 2. Security headers on every response
app.use(securityHeaders);

// 3. CORS for cross-origin access
app.use(corsMiddleware);

// 4. CSRF protection for state-changing requests (double submit cookie)
app.use(csrf());

// 5. Rate limiting
app.use(rateLimiter);

// Body parsing
app.use(express.json({ limit: '4mb' }));
app.use(express.urlencoded({ extended: true, limit: '4mb' }));

// Health check
app.get('/health', async (req, res) => {
  await hospitalPool.query('SELECT 1');
  res.json({ status: 'ok', database: 'connected' });
});

app.get('/api-docs.json', (req, res) => res.json(swaggerSpec));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Mount Routes
app.use('/v1/hello-world', helloWorldRouter);
app.use('/v1/hospital', hospitalRouter);

// Centralized error handling (must be mounted last)
app.use(notFound);
app.use(errorHandler);

const { server, protocol } = createServer();

server.listen(PORT, HOST, () => {
  console.log(`Server is running on ${protocol}://${HOST}:${PORT}`);
});
