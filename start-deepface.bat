@echo off
echo ====================================
echo DeepFace Service Quick Start
echo ====================================
echo.

echo Checking if Docker is installed...
docker --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Docker is not installed or not in PATH
    echo Please install Docker Desktop from: https://www.docker.com/products/docker-desktop
    echo.
    pause
    exit /b 1
)

echo Docker found!
echo.

echo Checking if DeepFace container is already running...
docker ps --filter "name=deepface" --format "{{.Names}}" | findstr "deepface" >nul 2>&1
if not errorlevel 1 (
    echo DeepFace container is already running!
    echo.
    echo You can access it at: http://localhost:5005
    echo.
    echo Commands:
    echo   - To stop: docker stop deepface
    echo   - To restart: docker restart deepface
    echo   - To view logs: docker logs deepface -f
    echo.
    pause
    exit /b 0
)

echo No running DeepFace container found.
echo.

echo Checking if DeepFace container exists (but stopped)...
docker ps -a --filter "name=deepface" --format "{{.Names}}" | findstr "deepface" >nul 2>&1
if not errorlevel 1 (
    echo Found stopped DeepFace container. Starting it...
    docker start deepface
    echo.
    echo DeepFace service started!
    echo Access it at: http://localhost:5005
    echo.
    pause
    exit /b 0
)

echo No existing DeepFace container found.
echo.

echo Options:
echo [1] Pull and run official DeepFace image (Recommended)
echo [2] Clone DeepFace repo and run with Docker Compose
echo [3] Exit
echo.

set /p choice="Enter your choice (1-3): "

if "%choice%"=="1" (
    echo.
    echo Pulling and running official DeepFace Docker image...
    echo This might take a few minutes on first run...
    echo.
    
    docker run -d --name deepface -p 5005:5005 serengil/deepface
    
    if errorlevel 1 (
        echo.
        echo ERROR: Failed to start DeepFace container
        echo.
        pause
        exit /b 1
    )
    
    echo.
    echo ====================================
    echo SUCCESS! DeepFace is now running!
    echo ====================================
    echo.
    echo Service URL: http://localhost:5005
    echo.
    echo Useful commands:
    echo   - Stop service:    docker stop deepface
    echo   - Start service:   docker start deepface
    echo   - Restart service: docker restart deepface
    echo   - View logs:       docker logs deepface -f
    echo   - Remove service:  docker rm -f deepface
    echo.
    echo Testing the service...
    timeout /t 5 /nobreak >nul
    curl http://localhost:5005/ 2>nul
    echo.
    echo.
    echo You can now use the WebcamCapture component!
    echo.
    pause
    exit /b 0
)

if "%choice%"=="2" (
    echo.
    echo Checking if DeepFace repo exists...
    
    if exist "..\deepface" (
        echo DeepFace repo found!
        cd ..\deepface\scripts
        echo Running dockerize script...
        call dockerize.sh
    ) else (
        echo DeepFace repo not found. Cloning...
        cd ..
        git clone https://github.com/serengil/deepface.git
        cd deepface\scripts
        echo Running dockerize script...
        call dockerize.sh
    )
    
    echo.
    pause
    exit /b 0
)

if "%choice%"=="3" (
    echo Exiting...
    exit /b 0
)

echo Invalid choice. Please run the script again.
pause
