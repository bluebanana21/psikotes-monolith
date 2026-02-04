@echo off
echo ====================================
echo Starting DeepFace Server
echo ====================================
echo.

REM Check if virtual environment exists
if not exist "venv_deepface" (
    echo ERROR: Virtual environment not found!
    echo.
    echo Please run: setup-deepface-venv.bat first
    echo.
    pause
    exit /b 1
)

echo Activating virtual environment...
call venv_deepface\Scripts\activate.bat

echo.
echo Starting DeepFace server...
echo.

python deepface-server.py

pause
