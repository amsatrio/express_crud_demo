# Express CRUD Demo

REST API for hospital **m-biodata** built with Express 5 + MySQL (mysql2/promise).

## Setup

```bash
yarn add express mysql2 dotenv cors multer
```

Configure the connection in `.env` (`DB_HOSPITAL_*`), then run:

```bash
make start        # or: node server.js
```

Base URL: `http://localhost:3000`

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

```bash
# Create with an image
curl -X POST http://localhost:3000/v1/hospital/m-biodata \
  -F 'fullname=Budi Santoso' \
  -F 'mobilePhone=081234567890' \
  -F 'image=@./photo.png'

# List
curl 'http://localhost:3000/v1/hospital/m-biodata?page=0&size=10&search=Budi'

# Update (id in the body, replace the image)
curl -X PUT http://localhost:3000/v1/hospital/m-biodata \
  -F 'id=1' \
  -F 'fullname=Budi Santoso' \
  -F 'mobilePhone=089999999999' \
  -F 'image=@./photo.png'

# Delete
curl -X DELETE 'http://localhost:3000/v1/hospital/m-biodata/1'
```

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
| 404 | `NOT_FOUND` | Unmatched route |
| 409 | `DUPLICATE_ENTRY` / `RECORD_IN_USE` | Database conflict |
| 413 | `PAYLOAD_TOO_LARGE` | Body or uploaded file exceeds limit |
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
