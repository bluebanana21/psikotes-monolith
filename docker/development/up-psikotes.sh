#!/usr/bin/env bash

set -euo pipefail

# Contains script, the compose files, and .env
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ENV_FILE="$SCRIPT_DIR/.env"
NETWORK_NAME="persada-net"

# Ensure .env exists
if [[ ! -f "$ENV_FILE" ]]; then
    if [[ -f "$SCRIPT_DIR/.env.example" ]]; then
        cp "$SCRIPT_DIR/.env.example" "$ENV_FILE"
        echo "[INFO] Created .env from .env.example"
        echo "[WARN] Edit $ENV_FILE (DB passwords, JWT_SECRET, SMTP settings), then run this script again."
        exit 1
    else
        echo "[ERROR] No .env or .env.example found in $SCRIPT_DIR" >&2
        exit 1
    fi
fi

# Load .env into this shell so the summary below can use the variables
set -a
# shellcheck disable=SC1090
source "$ENV_FILE"
set +a

# Shared network used by both compose projects (declared external: true in both files)
if ! docker network inspect "$NETWORK_NAME" >/dev/null 2>&1; then
    docker network create "$NETWORK_NAME" >/dev/null
    echo "[INFO] Created network $NETWORK_NAME"
fi

reinstallDB(){
echo
# Stop and delete containers and imaes\
echo "[1/2] Deleting images for Mariadb & phpMyAdmin..."
docker rm -f psikotes-database-phpmyadmin-1 && docker rmi phpmyadmin:latest
docker rm -f psikotes-database-db-1 && docker rmi psikotes-persada-database:latest

echo "[2/2] Reinstalling & starting Mariadb + phpMyAdmin (waiting until healthy)..."
docker compose \
    -f "$SCRIPT_DIR/mariadb-compose.yaml" \
    --env-file "$ENV_FILE" \
    up -d --build --wait --wait-timeout 300    


echo ""
echo "============================================================"
echo " Psikotes Database is UP!"
echo " - phpMyAdmin  : http://localhost:${PHPMYADMIN_PORT}"
echo " - MariaDB     : localhost:${MARIADB_PORT} (db: ${MARIADB_DATABASE})"
echo "============================================================"
echo " The SQL backup is imported automatically on the first start."
echo " To reset the tables later, run:"
echo "   $SCRIPT_DIR/sql/drop-tables.sh"
}

reinstallApp(){
echo
# Stop and delete containers
echo "[1/2] Deleting Psikotes images (Node + Express)..."
docker rm -f psikotes-web-frontend-1 && docker rmi persada-psikotes-frontend:latest
docker rm -f psikotes-web-backend-1 && docker rmi persada-psikotes-backend:latest

echo "[2/2] Building & starting Psikotes (Node + Express)..."
docker compose \
    -f "$SCRIPT_DIR/psikotes-compose.yaml" \
    --env-file "$ENV_FILE" \
    up -d --build    

echo ""
echo "============================================================"
echo " Persada Psikotes is UP!"
echo " - Psikotes    : http://localhost:${PSIKOTES_FRONTEND_PORT}"
echo " - Psikotes API: http://localhost:${PSIKOTES_BACKEND_PORT}"
echo "============================================================"
echo ""
}

deleteEverything(){
echo
echo "[1/2] Deleting images for Mariadb & phpMyAdmin..."
docker rm -f psikotes-database-phpmyadmin-1 && docker rmi phpmyadmin:latest
docker rm -f psikotes-database-db-1 && docker rmi psikotes-persada-database:latest

echo "[2/2] Deleting Psikotes images (Node + Express)..."
docker rm -f psikotes-web-frontend-1 && docker rmi persada-psikotes-frontend:latest
docker rm -f psikotes-web-backend-1 && docker rmi persada-psikotes-backend:latest

echo ""
echo "============================================================"
echo "! ALL PSIKOTES CONTAINERS AND IMAGES DELETED !"
echo "============================================================"
echo ""
}

installEverything(){
echo
    echo "[1/2] Starting MariaDB + phpMyAdmin (waiting until healthy)..."
docker compose \
    -f "$SCRIPT_DIR/mariadb-compose.yaml" \
    --env-file "$ENV_FILE" \
    up -d --build --wait --wait-timeout 300

echo "[2/2] Building & starting Psikotes (Node + Express)..."
docker compose \
    -f "$SCRIPT_DIR/psikotes-compose.yaml" \
    --env-file "$ENV_FILE" \
    up -d --build

echo ""
echo "============================================================"
echo " Persada Psikotes is UP!"
echo " - Psikotes    : http://localhost:${PSIKOTES_FRONTEND_PORT}"
echo " - Psikotes API: http://localhost:${PSIKOTES_BACKEND_PORT}"
echo " - phpMyAdmin  : http://localhost:${PHPMYADMIN_PORT}"
echo " - MariaDB     : localhost:${MARIADB_PORT} (db: ${MARIADB_DATABASE})"
echo "============================================================"
echo " The SQL backup is imported automatically on the first start."
echo " To reset the tables later, run:"
echo "   $SCRIPT_DIR/sql/drop-tables.sh"
echo ""
}

stopContainers(){
echo
echo "[1/2] Stopping Mariadb & phpMyAdminContainers..."
docker stop psikotes-database-phpmyadmin-1 psikotes-database-db-1

echo "[2/2] Stopping Psikotes containers..."
docker stop psikotes-web-frontend-1 psikotes-web-backend-1

echo ""
echo "============================================================"
echo "STOPPED ALL PSIKOTES CONTAINERS"
echo "============================================================"
echo ""
}

startContainers(){
echo
echo "[1/2] Starting Mariadb & phpMyAdminContainers..."
docker start psikotes-database-phpmyadmin-1 psikotes-database-db-1

echo "[2/2] Starting Psikotes containers..."
docker start psikotes-web-frontend-1 psikotes-web-backend-1

echo ""
echo "============================================================"
echo "STARTED ALL PSIKOTES CONTAINERS"
echo "============================================================"
echo ""
}

while : 
    do 
    # clear
    cat << EOF
============================================================
Menu
------------------------------------------------------------
Enter your choice:
1) Install everything
2) Delete Everything
3) Start Containers
4) Stop Containers
5) Reinstall Psikotes Database
6) Reinstall Psikotes Web
7) Quit
============================================================
EOF
    read -n1 -s
    case "$REPLY" in
    "1") installEverything ;;
    "2") deleteEverything ;;
    "3") startContainers ;;
    "4") stopContainers ;;
    "5") reinstallDB ;;
    "6") reinstallApp ;;
    "7") break ;;
    esac
    sleep 1
done