# Build Process

## Git Pull

Pull the github repository

```
git pull https://github.com/bluebanana21/psikotes-monolith.git
cd psikotes-monolith
```

After pulling the repository you can run the app using Docker.

## Docker Build

```
# cd into the docker directory
cd cocker/development

# Copy the .env example file
cp .env.example .env
```

Edit the .env file

```
MAIL_HOST=
MAIL_PORT=
SMTP_USER=
SMTP_PASS=

URL= # URL where app will run. Ex: http://localhost

JWT_SECRET=

IMAGE_BASE_URL=

MARIADB_ROOT_PASSWORD=
MARIADB_DATABASE=
MARIADB_USER=
MARIADB_PASSWORD=

PSIKOTES_FRONTEND_PORT=
PSIKOTES_BACKEND_PORT=
PHPMYADMIN_PORT=
MARIADB_PORT=
```

Run the scripts below to simplify the docker process.

```
# On Windows 11
.\up-psikotes.ps1

# On MacOS/Unix systems
./up-psikotes.sh
```
