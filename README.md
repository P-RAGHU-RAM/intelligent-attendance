# Intelligent Attendance - Dockerized

This project contains a Node.js + Express backend and a MongoDB database. It is configured to run with Docker Compose.

Prerequisites
- Docker
- Docker Compose (v2 or the docker CLI with compose enabled)

Run locally with Docker Compose

1. Build and start services in detached mode:

```bash
cd "$(pwd)"
docker-compose up -d --build
```

2. Check service logs:

```bash
docker-compose logs -f
```

3. Test the API (example):

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"teacher@example.com", "password":"test123", "role":"teacher"}'
```

Notes
- The `app` service reads the `DB_URL` environment variable defined in `docker-compose.yml`.
- If you change dependencies, rebuild the image using `docker-compose up -d --build`.

Troubleshooting
- If you see a warning that the top-level `version` is obsolete, the compose file has been updated to remove it.
- If MongoDB connection times out, ensure the `db` service is healthy (`docker-compose ps` and `docker-compose logs db`).
# intelligent-attendance
