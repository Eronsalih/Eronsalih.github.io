# Docker

The portfolio is a static site. Docker packages the production build together with Nginx so it
runs the same way on any machine. (Production on GitHub Pages does not use this image; Docker is
used for local development, infrastructure practice and testing.)

## Files

| File            | Purpose                                                                  |
| --------------- | ------------------------------------------------------------------------ |
| `Dockerfile`    | Multi-stage build: Node compiles the app, Nginx serves the result        |
| `nginx.conf`    | Server config: port 8080, caching, security headers, `/healthz` endpoint |
| `.dockerignore` | Keeps `node_modules`, `.git`, secrets and docs out of the build context  |
| `compose.yaml`  | One-command local run with hardening options                             |

## Why multi-stage?

Stage 1 (`node:22-alpine`) installs dependencies with `npm ci` and runs `npm run build`.
Stage 2 (`nginxinc/nginx-unprivileged`) copies only `dist/`. Node, npm and the source code never
reach the final image, so it is small and has a smaller attack surface.

## Port map (kept identical everywhere)

| Place                | Port                  |
| -------------------- | --------------------- |
| `nginx.conf`         | `listen 8080`         |
| `Dockerfile`         | `EXPOSE 8080`         |
| `compose.yaml`       | `8080:8080`           |
| Kubernetes (Phase 9) | `containerPort: 8080` |

## Commands

```powershell
docker build -t eron-portfolio:1.0.0 .   # build the image and tag it
docker compose up -d --build             # build if needed, start in the background
docker compose ps                        # status and health
docker compose logs                      # Nginx logs
docker compose down                      # stop and remove the container
```

Open http://localhost:8080/.

## Security choices

- Non-root user (the "unprivileged" Nginx image).
- Read-only root filesystem with a writable `/tmp` only.
- All Linux capabilities dropped; `no-new-privileges` enabled.
- No secrets in the image; `.dockerignore` blocks `.env` files.
