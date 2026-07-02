# Deployment

SpecPilot ships as a single container image built from the repository `Dockerfile`.

## Build

```pwsh
docker build -t specpilot:latest .
```

## Run

```pwsh
docker run -p 3000:3000 specpilot:latest
```

## Smoke check (NFR-DEPLOY-SMOKE)

After the container is running, verify the health route:

```pwsh
sh deploy/smoke.sh http://localhost:3000
```

The check passes when `/health` returns `{"status":"ok"}` within the timeout.

## Rollback

The service is stateless and keeps no user content, so rollback is redeploying the previous
image tag. No data migration or cleanup is required.
