@echo off
REM Clean and setup React Native Vector Icons

echo.
echo ========================================
echo Kisaan App - Icon Setup Script
echo ========================================
echo.

REM Step 1: Clear node_modules and cache
echo Step 1: Clearing node_modules and cache...
rmdir /s /q node_modules
del package-lock.json

echo.
echo Step 2: Reinstalling dependencies...
npm install

echo.
echo Step 3: Cleaning Android build...
cd android
call gradlew.bat clean
cd ..

echo.
echo Step 4: Cleaning React Native cache...
rmdir /s /q %localappdata%\Metro

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Run: npx react-native start (in terminal 1)
echo 2. Run: npx react-native run-android (in terminal 2)
echo.
pause
