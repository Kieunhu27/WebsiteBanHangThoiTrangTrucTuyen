@echo off
chcp 65001 > nul
echo ============================================================
echo   HỆ THỐNG WEBSITE BÁN HÀNG THỜI TRANG TRỰC TUYẾN - VELOUR
echo ============================================================
echo.

:: 1. Kiểm tra và khởi động MongoDB nếu chưa chạy
powershell -Command "if (!(Test-NetConnection -ComputerName 127.0.0.1 -Port 27017 -WarningAction SilentlyContinue).TcpTestSucceeded) { Start-Process -FilePath '%USERPROFILE%\mongodb_bin\mongod.exe' -ArgumentList '--dbpath \"%USERPROFILE%\mongodb_data\" --port 27017 --bind_ip 127.0.0.1' -WindowStyle Hidden; Start-Sleep -Seconds 2; Write-Host '✅ Đã khởi động dịch vụ MongoDB' } else { Write-Host '✅ MongoDB đã sẵn sàng trên cổng 27017' }"

:: 2. Khởi động Web Server
echo 🚀 Đang khởi động Web Server...
cd /d "%~dp0backend"
start http://localhost:5000/
node server.js
