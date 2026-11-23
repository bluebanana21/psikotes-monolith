#!/usr/bin/env bash

set -euo pipefail

CONTAINER="psikotes-persada-container-db-1"
DATABASE="persada_psikotes"
DATABASE_PASSWORD="Pada@26!!"
USER_NAME="persada"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MIGRATION_PATH="$SCRIPT_DIR/migrations"

SCRIPTS=(
    "01_tables.sql"
)

for script in "${SCRIPTS[@]}"; do
    path="$MIGRATION_PATH/$script"

    if [[ ! -f "$path" ]]; then
        printf 'Missing migration: %s\n' "$path" >&2
        exit 1
    fi

    printf 'Running %s...\n' "$path"
    docker exec -i "$CONTAINER" mariadb \
        -u "$USER_NAME" \
        -p"$DATABASE_PASSWORD" \
        --database "$DATABASE" < "$path"
done

printf '\nAll migrations applied successfully.\n'