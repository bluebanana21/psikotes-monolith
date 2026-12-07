FROM mariadb:latest

RUN apt-get update \
    && apt-get install -y --no-install-recommends gettext-base \
    && rm -rf /var/lib/apt/lists/*

COPY psikotes-dump.sql.template /docker-entrypoint-initdb.d/
COPY 01-import.sh /docker-entrypoint-initdb.d/

RUN chmod +x /docker-entrypoint-initdb.d/01-import.sh