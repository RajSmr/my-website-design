#!/bin/bash
echo "================================================"
echo "  My Website Design - Quick Start (Mac/Linux)"
echo "================================================"

# Backend
echo ""
echo "[1/2] Setting up Django Backend..."
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt -q
python manage.py migrate
python manage.py seed_data
echo "Starting Django on http://localhost:8000 ..."
python manage.py runserver &
DJANGO_PID=$!
cd ..

# Wait for Django to start
sleep 3

# Frontend
echo ""
echo "[2/2] Setting up React Frontend..."
cd frontend
npm install
echo "Starting React on http://localhost:3000 ..."
npm start &
REACT_PID=$!
cd ..

echo ""
echo "================================================"
echo "  Both servers are running!"
echo "  Backend:  http://localhost:8000"
echo "  Frontend: http://localhost:3000"
echo "  Press Ctrl+C to stop both."
echo "================================================"

# Wait for Ctrl+C
trap "kill $DJANGO_PID $REACT_PID; exit" INT
wait
