#!/bin/bash
set -e

echo "[INFO] Importing Psikotes database dump..."

envsubst '${IMAGE_BASE_URL}' \
    < /docker-entrypoint-initdb.d/psikotes-dump.sql.template \
    | mariadb \
        --protocol=socket \
        -u root \
        -p"${MARIADB_ROOT_PASSWORD}" \
        "${MARIADB_DATABASE}"

echo "[INFO] Database dump imported successfully."