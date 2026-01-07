# Dummy REST Server

A bare-minimum in-memory CRUD Express server with request logging.

## Quick Start

```bash
npm install
npm start
```

Server runs on `http://localhost:3000` (or `PORT` environment variable).

## API Endpoints

### Health Check

```bash
curl http://localhost:3000/health
```

Response: `{ "status": "ok" }`

### Create Item (POST)

```bash
curl -X POST http://localhost:3000/ \
  -H "Content-Type: application/json" \
  -d '{"name": "test", "value": 123}'
```

If `id` is not provided in the body, one will be auto-generated. Response: `201` with the created item.

### Get All Items (GET)

```bash
curl http://localhost:3000/
```

Response: `{ "items": [...] }`

### Get Single Item (GET with id)

```bash
curl http://localhost:3000/?id=1234567890
```

Response: `200` with the item, or `404` if not found.

### Replace Item (PUT)

```bash
curl -X PUT "http://localhost:3000/?id=1234567890" \
  -H "Content-Type: application/json" \
  -d '{"name": "updated", "value": 456}'
```

Requires `id` query parameter. Returns `404` if item doesn't exist.

### Partial Update (PATCH)

```bash
curl -X PATCH "http://localhost:3000/?id=1234567890" \
  -H "Content-Type: application/json" \
  -d '{"value": 999}'
```

Requires `id` query parameter. Merges provided fields into existing item. Returns `404` if item doesn't exist.

### Delete Item (DELETE with id)

```bash
curl -X DELETE "http://localhost:3000/?id=1234567890"
```

Deletes a single item. Response: `{ "deleted": "1234567890" }`

### Delete All Items (DELETE)

```bash
curl -X DELETE http://localhost:3000/
```

Clears all stored items. Response: `{ "deleted": <count> }`

## Request Logging

All incoming requests are automatically logged to the console with:
- HTTP method
- Path
- Status code
- Request duration (ms)

Example log output:
```
GET /health 200 - 2ms
POST / 201 - 5ms
GET / 200 - 1ms
```

