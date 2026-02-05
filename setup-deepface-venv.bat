@echo off
echo ====================================
echo DeepFace Setup with Virtual Environment
echo ====================================
echo.

echo Checking Python version...
python --version

echo.
echo IMPORTANT: DeepFace requires Python 3.9, 3.10, or 3.11
echo Your current Python version might be 3.14, which is TOO NEW for TensorFlow
echo.
echo Options:
echo [1] I want to install Python 3.11 (RECOMMENDED)
echo [2] I already have Python 3.11 installed, let me specify the path
echo [3] Exit and install Python 3.11 manually
echo.

set /p choice="Enter your choice (1-3): "

if "%choice%"=="1" (
    echo.
    echo Please download and install Python 3.11 from:
    echo https://www.python.org/downloads/release/python-3110/
    echo.
    echo Download: "Windows installer (64-bit)"
    echo.
    echo IMPORTANT during installation:
    echo  1. CHECK "Add Python 3.11 to PATH"
    echo  2. Click "Install Now"
    echo  3. After installation, run this script again
    echo.
    start https://www.python.org/downloads/release/python-3110/
    pause
    exit /b 0
)

if "%choice%"=="2" (
    echo.
    echo Enter the full path to your Python 3.11 executable:
    echo Example: C:\Python311\python.exe
    echo.
    set /p PYTHON_PATH="Python 3.11 path: "
    
    if not exist "%PYTHON_PATH%" (
        echo.
        echo ERROR: File not found: %PYTHON_PATH%
        echo.
        pause
        exit /b 1
    )
    
    goto :create_venv
)

if "%choice%"=="3" (
    echo.
    echo Please download Python 3.11 from:
    echo https://www.python.org/downloads/release/python-3110/
    echo.
    echo After installing, run this script again.
    echo.
    pause
    exit /b 0
)

echo Invalid choice
pause
exit /b 1

:create_venv
if not defined PYTHON_PATH (
    set PYTHON_PATH=python
)

echo.
echo ====================================
echo Creating Virtual Environment
echo ====================================
echo.

REM Remove old venv if exists
if exist "venv_deepface" (
    echo Removing old virtual environment...
    rmdir /s /q venv_deepface
)

echo Creating new virtual environment with Python 3.11...
"%PYTHON_PATH%" -m venv venv_deepface

if errorlevel 1 (
    echo.
    echo ERROR: Failed to create virtual environment
    echo Make sure you have Python 3.11 installed
    echo.
    pause
    exit /b 1
)

echo.
echo Activating virtual environment...
call venv_deepface\Scripts\activate.bat

echo.
echo ====================================
echo Installing Required Packages
echo ====================================
echo.
echo This will take 5-10 minutes. Please be patient...
echo.

REM Upgrade pip first
python -m pip install --upgrade pip

REM Install packages one by one for better error handling
echo [1/5] Installing Flask...
pip install flask flask-cors

echo [2/5] Installing OpenCV...
pip install opencv-python-headless

echo [3/5] Installing TensorFlow...
pip install tensorflow

echo [4/5] Installing DeepFace...
pip install deepface

echo [5/5] Installing additional dependencies...
pip install pillow numpy pandas

if errorlevel 1 (
    echo.
    echo ERROR: Package installation failed
    echo.
    pause
    exit /b 1
)

echo.
echo ====================================
echo Installation Complete!
echo ====================================
echo.
echo Virtual environment created at: venv_deepface
echo.
echo To start the server in the future, run:
echo   start-deepface-venv.bat
echo.
echo Starting server now...
echo.

python deepface-server.py

pause
