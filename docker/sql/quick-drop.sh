#!/usr/bin/env bash

set -euo pipefail

CONTAINER="development-db-1"
DATABASE="persada_psikotes"
DATABASE_PASSWORD="Pada@26!!"
USER_NAME="persada"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

MIGRATION_FOLDERS=(
    "migrations:01_tables.sql"
)


printf 'Dropping schemas...\n'
docker exec -i "$CONTAINER" mariadb \
    -u "$USER_NAME" \
    -p"$DATABASE_PASSWORD" \
    --database "$DATABASE" <<'SQL'
    
BEGIN;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS surveys CASCADE;
DROP TABLE IF EXISTS sections CASCADE;
DROP TABLE IF EXISTS questions CASCADE;
DROP TABLE IF EXISTS questionchoices CASCADE;
DROP TABLE IF EXISTS answers CASCADE;
DROP TABLE IF EXISTS answerchoices CASCADE;
DROP TABLE IF EXISTS results CASCADE;
DROP TABLE IF EXISTS reviews CASCADE;
DROP TABLE IF EXISTS kostickresults CASCADE;
DROP TABLE IF EXISTS positionconditions CASCADE;
DROP TABLE IF EXISTS positionrules CASCADE;
DROP TABLE IF EXISTS clientpersada CASCADE;
DROP TABLE IF EXISTS migrations CASCADE;
DROP TABLE IF EXISTS otpCodes CASCADE;
DROP TABLE IF EXISTS modulInfo CASCADE;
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