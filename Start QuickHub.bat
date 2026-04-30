@echo off
title QuickHub Dev Server
echo Starting QuickHub...
echo.
echo Opening in browser at http://localhost:5173
echo Press Ctrl+C to stop the server.
echo.
start "" "http://localhost:5173"
npm.cmd run dev
pause
