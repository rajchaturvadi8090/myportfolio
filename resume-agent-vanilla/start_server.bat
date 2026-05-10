@echo off
echo =======================================================
echo Starting Local Web Server...
echo Please do NOT close this window!
echo =======================================================
start python -m http.server 8080
echo.
echo =======================================================
echo Generating Public Link using Secure SSH Tunnel...
echo Please wait 5-10 seconds for the link to appear below.
echo Aapka link "https://xxxx.lhr.life" ke format me hoga!
echo =======================================================
ssh -o StrictHostKeyChecking=no -R 80:localhost:8080 nokey@localhost.run
pause
