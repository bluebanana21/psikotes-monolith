#!/usr/bin/env bash

set -euo pipefail

CONTAINER="psikotes-persada-container-db-1"
DATABASE="persada_psikotes"
DATABASE_PASSWORD="Pada@26!!"
USER_NAME="persada"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

MIGRATION_FOLDERS=(
    "migrations:01_tables.sql"
    "migrations.seeding:01_seed.sql"
)


printf 'Dropping schemas...\n'
docker exec -i "$CONTAINER" mariadb \
    -u "$USER_NAME" \
    -p"$DATABASE_PASSWORD" \
    --database "$DATABASE" <<'SQL'
    
BEGIN;
SET foreign_key_checks=0;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS surveys;
DROP TABLE IF EXISTS sections;
DROP TABLE IF EXISTS questions;
DROP TABLE IF EXISTS questionchoices;
DROP TABLE IF EXISTS answers;
DROP TABLE IF EXISTS answerchoices;
DROP TABLE IF EXISTS results;
DROP TABLE IF EXISTS reviews;
DROP TABLE IF EXISTS kostickresults;
DROP TABLE IF EXISTS positionconditions;
DROP TABLE IF EXISTS positionrules;
DROP TABLE IF EXISTS clientpersada;
DROP TABLE IF EXISTS migrations;
DROP TABLE IF EXISTS otpCodes;
DROP TABLE IF EXISTS modulInfo;
SET foreign_key_checks=1;
COMMIT;
SQL

for folder_scripts in "${MIGRATION_FOLDERS[@]}"; do
    folder="${folder_scripts%%:*}"
    scripts_csv="${folder_scripts#*:}"
    IFS=',' read -r -a scripts <<< "$scripts_csv"

    for script in "${scripts[@]}"; do
        path="$SCRIPT_DIR/$folder/$script"

        if [[ ! -f "$path" ]]; then
            printf 'Missing migration: %s\n' "$path" >&2
            exit 1
        fi

        # Skip files with no executable SQL (comments/blank only)
        if ! grep -q -v -E '^\s*(--|$)' "$path"; then
            printf 'Warning: %s contains no executable SQL. Skipping.\n' "$script"
            continue
        fi

        printf 'Running %s...\n' "$script"
        docker exec -i "$CONTAINER" mariadb \
            -u "$USER_NAME" \
            -p"$DATABASE_PASSWORD" \
            --database "$DATABASE" < "$path"
    done
done

printf '\nDatabase recreated successfully.\n'