# Express CRUD Demo

REST API for hospital **m-biodata** built with Express 5 + MySQL (mysql2/promise).

## Setup

```bash
yarn add express mysql2 dotenv cors multer helmet express-rate-limit
```

Configure the connection in `.env` (`DB_HOSPITAL_*`) and TLS (`SERVER_CERT`,
`SERVER_CERT_KEY`), then run:

```bash
make start        # or: node server.js
```

Base URL: `https://localhost:7000` (the bundled certificate is self-signed, so CLI clients
need `-k`). When `SERVER_CERT` / `SERVER_CERT_KEY` are unset or missing, the server falls back
to HTTP.

## Endpoints

| Method | Path | Description |
| ------ | ---- | ----------- |
| GET    | `/health` | Server + database connectivity check |
| GET    | `/v1/hello-world` | Hello world |
| GET    | `/v1/hello-world/path/:message` | Hello world from path param |
| GET    | `/v1/hello-world/query` | Hello world from `?message=` |
| POST   | `/v1/hello-world/payload` | Echo `message` (5-20 chars) |
| GET    | `/v1/hello-world/error/:type` | Simulate a 503/500 error |
| POST   | `/v1/hospital/m-biodata` | Create biodata (multipart `image` upload supported) |
| GET    | `/v1/hospital/m-biodata` | List biodata (`?search=`, `?page=`, `?size=`) |
| GET    | `/v1/hospital/m-biodata/:id` | Get one biodata |
| PUT    | `/v1/hospital/m-biodata` | Full update (requires `id` in the body) |
| DELETE | `/v1/hospital/m-biodata/:id` | Delete a biodata record |

The module mirrors the Go reference module: camelCase JSON fields, `image` stored as a BLOB and
returned as a base64 string, and `isDelete` controllable through the update endpoint.

### Request fields

| Field | Required | Notes |
| ----- | -------- | ----- |
| `id` | PUT | Record id for updates; optional on create |
| `fullname` | optional | max 255 chars |
| `mobilePhone` | optional | max 15 chars |
| `image` | optional | file upload (`multipart/form-data`, field name `image`), stored as BLOB |
| `imagePath` | optional | path or URL of the photo, max 255 chars |
| `isDelete` | optional | when `true` on update, marks the record as deleted |

Send multipart requests with `curl -F` so the `image` file is uploaded. JSON requests are still
accepted for requests without an image.

### Examples

State-changing requests require the CSRF token from the `csrf_` cookie in the
`X-Csrf-Token` header.

```bash
# Fetch a CSRF token (stored in the __Host-csrf_ cookie over HTTPS)
curl -sk -c cookies.txt https://localhost:7000/health > /dev/null
CSRF=$(grep csrf_ cookies.txt | awk '{print $7}')

# Create with an image
curl -X POST https://localhost:7000/v1/hospital/m-biodata -k \
  -b cookies.txt -H "X-Csrf-Token: $CSRF" \
  -F 'fullname=Budi Santoso' \
  -F 'mobilePhone=081234567890' \
  -F 'image=@./photo.png'

# List
curl -k 'https://localhost:7000/v1/hospital/m-biodata?page=0&size=10&search=Budi'

# Update (id in the body, replace the image)
curl -X PUT https://localhost:7000/v1/hospital/m-biodata -k \
  -b cookies.txt -H "X-Csrf-Token: $CSRF" \
  -F 'id=1' \
  -F 'fullname=Budi Santoso' \
  -F 'mobilePhone=089999999999' \
  -F 'image=@./photo.png'

# Delete
curl -X DELETE 'https://localhost:7000/v1/hospital/m-biodata/1' -k \
  -b cookies.txt -H "X-Csrf-Token: $CSRF"
```

## Security

Middleware is ordered like the Go reference: request id, security headers, CORS, CSRF,
rate limiting, then body parsing.

| Middleware | Behavior |
| ---------- | -------- |
| TLS | HTTPS server using `SERVER_CERT` / `SERVER_CERT_KEY`; falls back to HTTP when the files are missing |
| `helmet` | CSP, HSTS (2 years, preload), `X-Content-Type-Options`, `X-Frame-Options`, and other security headers on every response |
| CORS | Allowed origins from `CORS_ALLOW_ORIGINS` (comma separated, `*` for all). Allows `X-Csrf-Token`, `Authorization` and caches preflight for 1 hour |
| CSRF | Double submit cookie: token in `csrf_` cookie over HTTP or `__Host-csrf_` over HTTPS, required in `X-Csrf-Token` for POST/PUT/PATCH/DELETE |
| Limiter | Per-IP request limit, defaults to 100 requests per 30 seconds. Returns 429 with `Retry-After` |

Tunable environment variables:

| Variable | Default | Description |
| -------- | ------- | ----------- |
| `SERVER_PORT` | `3000` | Listen port (falls back to `PORT`) |
| `SERVER_HOST` | `127.0.0.1` | Listen host (falls back to `HOST`) |
| `SERVER_CERT` | — | Path to the TLS certificate (PEM) |
| `SERVER_CERT_KEY` | — | Path to the TLS private key (PEM) |
| `CORS_ALLOW_ORIGINS` | `*` | Comma-separated allowed origins |
| `CSRF_COOKIE_SECURE` | auto | Override cookie `Secure`; defaults to the request protocol |
| `CSRF_COOKIE_NAME` | `csrf_` / `__Host-csrf_` | Override the CSRF cookie name |
| `CSRF_HEADER_NAME` | `X-Csrf-Token` | Override the CSRF header name |
| `RATE_LIMIT_MAX` | `100` | Requests allowed per window |
| `RATE_LIMIT_WINDOW_MS` | `30000` | Rate limit window in milliseconds |

## Response format

```json
{ "path": "/v1/hospital/m-biodata/1", "timestamp": "2026-12-02 13:45:10", "status": 200, "message": "success", "data": { "id": 1, "fullname": "..." } }
```

Create, update and delete return `{ "path", "timestamp", "status": 200, "message": "success" }`
without a `data` property.

Errors are produced centrally and return `{ "error": "...", "code": "..." }`:

| Status | `code` | Meaning |
| ------ | ------ | ------- |
| 400 | `BAD_REQUEST` / `INVALID_JSON` / `DATA_TOO_LONG` | Validation or malformed payload |
| 403 | `FORBIDDEN` | Missing or invalid CSRF token |
| 404 | `NOT_FOUND` | Unmatched route |
| 409 | `DUPLICATE_ENTRY` / `RECORD_IN_USE` | Database conflict |
| 413 | `PAYLOAD_TOO_LARGE` | Body or uploaded file exceeds limit |
| 429 | — | Rate limit exceeded (see `Retry-After`) |
| 503 | `DATABASE_UNAVAILABLE` | Database unreachable |
| 500 | — | Unexpected error (details hidden, logged server-side) |

Every response carries an `X-Request-Id` header (incoming value is reused if valid), and 5xx
errors are logged with that id.

## Error handling

Express has no `@RestControllerAdvice`; the equivalent is a 4-argument error-handling
middleware mounted last:

- `errors/AppError.js` / `errors/http.js` — typed errors (`BadRequestError`, `NotFoundError`, ...)
- `middleware/errorHandler.js` — the central handler; maps MySQL/body-parser/multer errors and hides internals
- `middleware/notFound.js` — 404 for unmatched routes
- `middleware/requestId.js` — request correlation id

Controllers just `throw` (Express 5 forwards rejected async promises automatically); they do not
format error responses.
