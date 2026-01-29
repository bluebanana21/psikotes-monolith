@echo off
echo ====================================
echo DeepFace Python Server Setup
echo ====================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python from: https://www.python.org/downloads/
    echo Make sure to check "Add Python to PATH" during installation
    echo.
    pause
    exit /b 1
)

echo Python found!
echo.

REM Check if pip is available
pip --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: pip is not available
    echo.
    pause
    exit /b 1
)

echo Installing required packages...
echo This may take a few minutes on first run...
echo.

REM Install required packages
pip install deepface flask flask-cors tf-keras opencv-python-headless

if errorlevel 1 (
    echo.
    echo ERROR: Failed to install packages
    echo.
    pause
    exit /b 1
)

echo.
echo ====================================
echo Installation complete!
echo ====================================
echo.
echo Starting DeepFace server...
echo.

REM Run the server
python deepface-server.py

pause
