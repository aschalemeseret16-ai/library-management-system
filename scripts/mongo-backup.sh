#!/usr/bin/env bash
set -euo pipefail

# Simple MongoDB backup script for docker-compose setup.
# Dumps the 'library' database into ./backups/<timestamp>/

BACKUP_DIR="$(pwd)/backups/$(date +%Y%m%d_%H%M%S)"
mkdir -p "$BACKUP_DIR"

echo "Creating backup in $BACKUP_DIR"

# If using docker-compose named service 'mongo', use docker exec. Otherwise adjust for remote DB.
if docker ps --format '{{.Names}}' | grep -q "mongo"; then
  CONTAINER=$(docker ps --format '{{.Names}}' | grep mongo | head -n1)
  docker exec "$CONTAINER" sh -lc "mongodump --db library --archive=/tmp/library.archive --gzip"
  docker cp "$CONTAINER":/tmp/library.archive - > "$BACKUP_DIR/library.archive"
  echo "Backup completed: $BACKUP_DIR/library.archive"
else
  echo "Mongo container not found. To backup a remote DB, set MONGO_URI and use mongodump locally."
  echo "Example: mongodump --uri=\"$MONGO_URI\" --archive=$BACKUP_DIR/library.archive --gzip"
fi
