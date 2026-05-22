@echo off
echo ============================================
echo    CRACK-XM - Premium Exam Prep Platform
echo ============================================
echo.
echo Starting development server...
echo The app will open at: http://localhost:3000
echo.
SET PATH=E:\ownproject\node-runtime\node-v20.18.0-win-x64;%PATH%
cd /d E:\ownproject\Crack-XM
npm run dev
pause
