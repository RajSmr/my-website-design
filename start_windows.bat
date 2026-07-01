@echo off
echo ================================================
echo   My Website Design - Quick Start (Windows)
echo ================================================

echo.
echo [1/2] Starting Django Backend...
cd backend
python -m venv venv 2>nul
call venv\Scripts\activate
pip install -r requirements.txt -q
python manage.py migrate --run-syncdb
python manage.py seed_data
start "Django Server" cmd /k "venv\Scripts\activate && python manage.py runserver"
cd ..

echo.
echo [2/2] Starting React Frontend...
cd frontend
call npm install
start "React Server" cmd /k "npm start"
cd ..

echo.
echo ================================================
echo   Both servers are starting up!
echo   Backend:  http://localhost:8000
echo   Frontend: http://localhost:3000
echo ================================================
pause
