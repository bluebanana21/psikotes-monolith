# Contains script, the compose files, and .env
$ScriptDir   = $PSScriptRoot
$EnvFile     = Join-Path $ScriptDir ".env"
$EnvExample  = Join-Path $ScriptDir ".env.example"
$NetworkName = "persada-net"

function Assert-LastExit([string]$What) {
    if ($LASTEXITCODE -ne 0) {
        Write-Host "[ERROR] $What failed (exit code $LASTEXITCODE)" -ForegroundColor Red
        exit $LASTEXITCODE
    }
}

# Ensure .env exists
if (-not (Test-Path $EnvFile)) {
    if (Test-Path $EnvExample) {
        Copy-Item $EnvExample $EnvFile
        Write-Host "[INFO] Created .env from .env.example"
        Write-Host "[WARN] Edit $EnvFile (DB passwords, JWT_SECRET, SMTP settings), then run this script again."
        exit 1
    } else {
        Write-Host "[ERROR] No .env or .env.example found in $ScriptDir" -ForegroundColor Red
        exit 1
    }
}

# Load .env into this process so the summary below can use the variables
foreach ($line in Get-Content $EnvFile) {
    $line = $line.Trim()
    if ($line -eq "" -or $line.StartsWith("#")) { continue }
    if ($line -match '^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$') {
        $name  = $Matches[1]
        $value = $Matches[2].Trim()
        if ($value -match '^"(.*)"$' -or $value -match "^'(.*)'$") { $value = $Matches[1] }
        [Environment]::SetEnvironmentVariable($name, $value, "Process")
    }
}

function ReInstall-Database{
    Write-Host
# Stop and delete containers and imaes\
Write-Host "[1/2] Deleting images for Mariadb & phpMyAdmin..."
docker rm -f psikotes-database-phpmyadmin-1 && docker rmi phpmyadmin:latest
docker rm -f psikotes-database-db-1 && docker rmi psikotes-persada-database:latest

Write-Host "[2/2] Reinstalling & starting Mariadb + phpMyAdmin (waiting until healthy)..."
docker compose `
        -f (Join-Path $ScriptDir "mariadb-compose.yaml") `
        --env-file $EnvFile `
    up -d --build --wait --wait-timeout 300    
    Assert-LastExit "MariaDB compose"


Write-Host ""
Write-Host "============================================================"
Write-Host " Psikotes Database is UP!"
Write-Host " - phpMyAdmin  : http://localhost:${PHPMYADMIN_PORT}"
Write-Host " - MariaDB     : localhost:${MARIADB_PORT} (db: ${MARIADB_DATABASE})"
Write-Host "============================================================"
Write-Host " The SQL backup is imported automatically on the first start."
Write-Host " To reset the tables later, run:"
Write-Host "   $SCRIPT_DIR/sql/drop-tables.sh"
}

function Reinstall-App{
Write-Host "[1/2] Deleting Psikotes images (Node + Express)..."
docker rm -f psikotes-web-frontend-1 && docker rmi persada-psikotes-frontend:latest
docker rm -f psikotes-web-backend-1 && docker rmi persada-psikotes-backend:latest

Write-Host "[2/2] Building & starting Psikotes (Node + Express)..."
docker compose `
    -f (Join-Path $ScriptDir "psikotes-compose.yaml") `
    --env-file $EnvFile `
    up -d --build
Assert-LastExit "Psikotes compose"
}

function Delete-Everything{
Write-Host
Write-Host "[1/2] Deleting images for Mariadb & phpMyAdmin..."
docker rm -f psikotes-database-phpmyadmin-1 && docker rmi phpmyadmin:latest
docker rm -f psikotes-database-db-1 && docker rmi psikotes-persada-database:latest

Write-Host "[2/2] Deleting Psikotes images (Node + Express)..."
docker rm -f psikotes-web-frontend-1 && docker rmi persada-psikotes-frontend:latest
docker rm -f psikotes-web-backend-1 && docker rmi persada-psikotes-backend:latest

Write-Host ""
Write-Host "============================================================"
Write-Host "! ALL PSIKOTES CONTAINERS AND IMAGES DELETED !"
Write-Host "============================================================"
Write-Host ""
}

function Install-Everything{
Write-Host "Install everything"

if (-not $networkExists) {
    docker network create $NetworkName | Out-Null
    Assert-LastExit "docker network create"
    Write-Host "[INFO] Created network $NetworkName"
}

Write-Host "[1/2] Starting MariaDB + phpMyAdmin (waiting until healthy)..."
docker compose `
    -f (Join-Path $ScriptDir "mariadb-compose.yaml") `
    --env-file $EnvFile `
    up -d --build --wait --wait-timeout 300
Assert-LastExit "MariaDB compose"

Write-Host "[2/2] Building & starting Psikotes (Node + Express)..."
docker compose `
    -f (Join-Path $ScriptDir "psikotes-compose.yaml") `
    --env-file $EnvFile `
    up -d --build
Assert-LastExit "Psikotes compose"

Write-Host ""
Write-Host "============================================================"
Write-Host " Persada Psikotes is UP!"
Write-Host " - Psikotes    : http://localhost:$($env:PSIKOTES_FRONTEND_PORT)"
Write-Host " - Psikotes API: http://localhost:$($env:PSIKOTES_BACKEND_PORT)"
Write-Host " - phpMyAdmin  : http://localhost:$($env:PHPMYADMIN_PORT)"
Write-Host " - MariaDB     : localhost:$($env:MARIADB_PORT) (db: $($env:MARIADB_DATABASE))"
Write-Host "============================================================"
Write-Host " The SQL backup is imported automatically on the first start."
Write-Host " To reset the tables later, run:"
Write-Host "   $ScriptDir\sql\drop-tables.sh"

}

function Stop-Containers{
Write-Host
Write-Host "[1/2] Stopping Mariadb & phpMyAdminContainers..."
docker stop psikotes-database-phpmyadmin-1 psikotes-database-db-1

Write-Host "[2/2] Stopping Psikotes containers..."
docker stop psikotes-web-frontend-1 psikotes-web-backend-1

Write-Host ""
Write-Host "============================================================"
Write-Host "STOPPED ALL PSIKOTES CONTAINERS"
Write-Host "============================================================"
Write-Host ""
}

function Start-Containers{
Write-Host
Write-Host "[1/2] Starting Mariadb & phpMyAdminContainers..."
docker start psikotes-database-phpmyadmin-1 psikotes-database-db-1

Write-Host "[2/2] Starting Psikotes containers..."
docker start psikotes-web-frontend-1 psikotes-web-backend-1

Write-Host ""
Write-Host "============================================================"
Write-Host "STARTED ALL PSIKOTES CONTAINERS"
Write-Host "============================================================"
Write-Host 
}


# Shared network used by both compose projects (declared external: true in both files)
$prev = $ErrorActionPreference
$ErrorActionPreference = "Continue"
docker network inspect $NetworkName *> $null
$networkExists = ($LASTEXITCODE -eq 0)
$ErrorActionPreference = $prev

while ($true) {
Write-Host "============================================================"
Write-Host "Menu"
Write-Host "------------------------------------------------------------"
Write-Host "Enter your choice:"
Write-Host "1) Install everything"
Write-Host "2) Delete Everything"
Write-Host "3) Start Containers"
Write-Host "4) Stop Containers"
Write-Host "5) Reinstall Psikotes Database"
Write-Host "6) Reinstall Psikotes Web"
Write-Host "7) Quit"
Write-Host "============================================================"
    $input = Read-Host "Enter your choice: "
    switch ($input){
        "1"{Install-Everything ; break}
        "2"{Delete-Everything ; break}
        "3"{Start-Containers ; break}
        "4"{Stop-Containers ; break}
        "5"{ReInstall-Database ; break}
        "6"{Reinstall-App ; break}
        "7"{exit;}
        default {"unknown status"}
    }
}