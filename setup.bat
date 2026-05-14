@echo off
echo ============================================
echo   HiGreen CSRD Application Setup
echo ============================================
echo.

echo [1/6] Checking Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)
echo Node.js is installed.

echo.
echo [2/6] Installing frontend dependencies...
cd "%~dp0"
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install frontend dependencies.
    pause
    exit /b 1
)

echo.
echo [3/6] Installing backend dependencies...
cd server
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install backend dependencies.
    pause
    exit /b 1
)

echo.
echo [4/6] Setting up Prisma...
cd server
call npx prisma generate
if errorlevel 1 (
    echo ERROR: Failed to generate Prisma client.
    pause
    exit /b 1
)

echo.
echo [5/6] Creating database schema...
call npx prisma db push
if errorlevel 1 (
    echo ERROR: Failed to create database schema.
    echo Please check your DATABASE_URL in server/.env
    pause
    exit /b 1
)

echo.
echo [6/6] Seeding database with sample data...
call npm run db:seed
if errorlevel 1 (
    echo WARNING: Failed to seed database. This is optional.
)

echo.
echo ============================================
echo   Setup Complete!
echo ============================================
echo.
echo To run the application:
echo   1. Start backend:  cd server ^&^& npm run dev
echo   2. Start frontend:  npm run dev
echo.
echo Make sure your PostgreSQL database is running
echo and DATABASE_URL is configured in server/.env
echo.
echo Database setup URL format:
echo   postgresql://username:password@host/database?sslmode=require
echo.
pause