---
title: Backups and updates
meta:
  title: Backups, restores, and updates in Mockoon Pro
  description: Learn how to back up and restore your persistent /data volume and update your self-hosted Mockoon Pro instance across Docker, Docker Compose, and Kubernetes.
order: 204
---

# Backups and updates

---

Mockoon Pro stores all persistent application state (the SQLite database, settings, user accounts, license information, and synchronized mock environments) in a single `/data` directory inside the container.

## Backups and restores

### Automatic backups

After initial setup, Mockoon Pro creates a timestamped `.tar.gz` archive every six hours without stopping the container and keeps the two latest completed archives in `/data/.backups/`. Each archive contains a transactionally consistent SQLite copy and the mock files saved to disk. Edits that have not yet been saved to disk are not included. If Pro detects data changing during capture, it skips publishing that archive and logs the failure.

Copy completed `mockoon-pro-*.tar.gz` archives off-host using a scheduled job or a sidecar with read-only access to the backup directory. Monitor for stale backups and configure retention at the destination. The archives contain sensitive data, including settings and credentials; restrict access. Keep your deployment configuration and any TLS files stored outside `/data` separately.

### Backing up the volume manually

Because SQLite uses write-ahead logging (WAL), we recommend stopping the container before copying `/data` or taking a snapshot of the volume. This lets database and mock-file writes finish before the backup starts. A snapshot taken while Pro is running is crash-consistent, not a coordinated backup of the database and mock files.

1. **Volume snapshots**: Take periodic snapshots of the persistent volume attached to `/data`.
2. **File archive**:
   ```bash
   docker stop --time 30 mockoon-pro
   docker run --rm \
     -v mockoon-data:/data:ro \
     -v "$(pwd)":/backup \
     alpine tar -czf /backup/mockoon-data-backup.tar.gz -C /data .
   docker start mockoon-pro
   ```

### Restoring from a backup

1. Extract the archive into a new, empty volume. Keep the original volume intact; do not extract over a live database or its WAL files.
2. Mount the restored volume at `/data` and start Pro with your deployment configuration. Make sure the container can read and write the restored files.
3. Verify sign-in, workspaces, and mock deployments on the restored instance before switching traffic.

## Updating Mockoon Pro

When a new version is released, back up your `/data` volume and update the container using the procedure matching your deployment method.

### With Docker Compose

1. **(Optional) Update the image tag**: If you pinned a specific version tag in your `docker-compose.yml` (e.g. `mockoon/pro:9.10.0`), update it to the target version. If you are tracking `latest`, leave it as is.
2. **Pull the latest image**:
   ```bash
   docker compose pull
   ```
3. **Recreate and restart the service**:
   ```bash
   docker compose up -d
   ```
   Docker Compose stops the old container and starts the updated one with zero data loss.
4. **Verify startup logs**:
   ```bash
   docker compose logs -f mockoon-pro
   ```
5. **Clean up old dangling images** (optional):
   ```bash
   docker image prune -f
   ```

### With Standalone Docker

1. **Pull the new image**:
   ```bash
   docker pull mockoon/pro:latest
   ```
2. **Stop and remove the old container**:
   ```bash
   docker stop mockoon-pro
   docker rm mockoon-pro
   ```
3. **Start the new container** with your existing volume mount and environment variables:
   ```bash
   docker run -d \
     --name mockoon-pro \
     -p 5020:5020 \
     -e NODE_ENV=production \
     -e PORT=5020 \
     -e MOCKOON_DOMAIN=mockoon.company.com \
     -e MOCKOON_SERVER_ID=mockoon-node-1 \
     -v mockoon-data:/data \
     mockoon/pro:latest
   ```

### With Kubernetes / OpenShift

If tracking `latest` with `imagePullPolicy: Always`, restart the deployment rollout to pull the new image:

```bash
kubectl rollout restart deployment/mockoon-pro
```

Or update the pinned version tag in your manifest / Helm values and apply:

```bash
kubectl apply -f deployment.yaml
```

### Automated migrations and major upgrades

When the updated container starts, any required SQLite database migrations and internal state upgrades are executed automatically. Check the [migrations for each version](pro-docs:self-hosting/migrations) to review version-specific changes.

When updating to a **new major version**, Mockoon Pro automatically migrates all synchronized environments in `/data`, persists the changes, and updates the team's compatible major version before accepting connections. **Desktop clients must also be updated to the same major version** to remain compatible, while the embedded web application is updated automatically with the server.
