@echo off
title Sharma Aluminium Udhyog - Live Local Server (http://localhost:3000)
echo Starting MongoDB service (if not already running)...
net start MongoDB >nul 2>&1
cd /d "D:\Website\Sharma Aluminium"
echo Starting Next.js live auto-reload server on http://localhost:3000 ...
npm run dev -- --port 3000
