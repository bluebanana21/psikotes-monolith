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

# Shared network used by both compose projects (declared external: true in both files)
$prev = $ErrorActionPreference
$ErrorActionPreference = "Continue"
docker network inspect $NetworkName *> $null
$networkExists = ($LASTEXITCODE -eq 0)
$ErrorActionPreference = $prev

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