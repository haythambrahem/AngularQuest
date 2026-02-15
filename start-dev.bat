@echo off
echo ?? Starting AngularQuest Development Environment...

echo ?? Starting PostgreSQL...
docker-compose up -d

echo ? Waiting for PostgreSQL...
timeout /t 5

echo ? Starting Spring Boot Backend...
cd backend
start cmd /k "mvnw spring-boot:run"

echo ? Waiting for backend...
timeout /t 10

echo ???  Starting Angular Frontend...
cd ..\frontend
start cmd /k "npm start"

echo.
echo ? Development environment started!
echo ?? Backend: http://localhost:8080
echo ?? Frontend: http://localhost:4200
echo ???  PgAdmin: http://localhost:5050
