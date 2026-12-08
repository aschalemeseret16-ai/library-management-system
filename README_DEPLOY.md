# Deployment Guide

This guide covers deploying MESI using Docker, Docker Compose, and a reverse proxy with TLS. It also documents the CI workflows included in this repository.

## Quick: Docker Compose (single host)

1. Create a production `.env` at the repo root with at least:

```
MONGO_URI=mongodb://mongo:27017/library
NODE_ENV=production
PORT=5000
JWT_SECRET=replace_this_with_a_strong_secret
REACT_APP_API_URL=/api
```

2. Build and run with `docker-compose`:

```bash
docker-compose build --no-cache
docker-compose up -d
docker-compose logs -f
```

The included `Dockerfile` is multi-stage: it builds the React client and copies `client/build` into the server image so the server can serve static files.

## Production with reverse proxy (recommended)

Use an external host or VM and run two containers behind `nginx` (or Traefik).

Example `nginx` server block (replace `example.com`):

```
server {
  listen 80;
  server_name example.com;

  location /api/ {
    proxy_pass http://127.0.0.1:5000/api/;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  }

  location / {
    proxy_pass http://127.0.0.1:5000/;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  }
}
```

Use Certbot to obtain TLS certificates:

```bash
sudo apt update
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d example.com
```

## GitHub Actions (CI/CD)

- `docker-publish.yml` builds the repository `Dockerfile` and pushes images to GHCR and Docker Hub (`meseret/mesi`).
- `smoke-test.yml` (included) pulls the published image, starts a Mongo container and the app container, and verifies the app responds on `/`.

### Required GitHub repository secrets

- `DOCKERHUB_USERNAME` — Docker Hub username (e.g., `meseret`)
- `DOCKERHUB_TOKEN` — Docker Hub access token
- `GITHUB_TOKEN` is provided automatically for GHCR login in the workflow

## Backups

You can schedule regular MongoDB backups using `mongodump` into a host-mounted volume. Example script `scripts/mongo-backup.sh` (provided) will dump the `library` database into `./backups`.

## Monitoring

- Use container-level monitoring (Prometheus + node_exporter + cAdvisor) or a hosted platform (Datadog, Papertrail). For logs, consider centralizing with a log drain.

## Smoke tests

After publishing images via CI, the `smoke-test` workflow will run and verify the HTTP root returns a response.

If you want me to provision a VM or set up an automated deploy pipeline to a specific provider (Render, Railway, DigitalOcean, AWS), tell me the provider and credentials (or allow me to produce the provider-specific configuration files), and I'll continue.
 
## Deploy to Render (zero-config Docker deploy)

1. Create a MongoDB Atlas cluster (free tier) and obtain a connection string. Set the database user password and add 0.0.0.0/0 to IP access list for testing (restrict in production).

2. In your GitHub repository, ensure `render.yaml` is present (this repo includes `render.yaml`) or create a Web Service in the Render dashboard and link your repo.

3. On Render (https://dashboard.render.com):
   - Create a new Web Service → Connect to GitHub → select this repo.
   - Choose "Docker" environment and point to `Dockerfile` (the manifest `render.yaml` automates this).
   - Add the following Environment secrets in Render's dashboard:
     - `MONGO_URI` = your Atlas connection string (replace password placeholder)
     - `JWT_SECRET` = a long random secret
     - `REACT_APP_API_URL` = /api
   - Enable Auto-Deploy from `main`.

Render will build the Docker image and provide a public URL (e.g., `https://mesi-web.onrender.com`). The URL appears in the Render service dashboard once deployment succeeds.

### Publish steps to get a public URL (summary)

1. Create MongoDB Atlas and get `MONGO_URI`.
2. Add GitHub repository secrets for Docker Hub if desired (`DOCKERHUB_USERNAME`, `DOCKERHUB_TOKEN`).
3. Push to `main` to trigger `docker-publish.yml` and `smoke-test.yml` workflows.
4. Create Render Web Service using `render.yaml` or through the dashboard — once it deploys, Render shows a public URL.

If you want, provide GitHub/Render access (or an API key) and I can trigger the Render creation for you.

Deployment guide

Local Docker (build and run):

```bash
docker-compose build --no-cache
docker-compose up -d
```

This starts the API on port 5000 and a MongoDB service. Configure `JWT_SECRET` by editing `docker-compose.yml` or passing env vars.

Deploy options:
- Use a Docker-based host (Render, Railway, Fly, DigitalOcean App Platform).
- Or build images and push to a registry (Docker Hub/GCR) and deploy to Kubernetes.

Notes:
- Ensure `MONGO_URI` points to a managed MongoDB (Atlas) in production.
- Set `NODE_ENV=production` and a secure `JWT_SECRET`.
