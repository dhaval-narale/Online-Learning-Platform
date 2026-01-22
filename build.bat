@echo off
echo Building Online Learning Platform...

echo Building User Service...
cd backend\user-service
call mvn clean package -DskipTests
cd ..\..

echo Building Course Service...
cd backend\course-service
call mvn clean package -DskipTests
cd ..\..

echo Building Quiz Service...
cd backend\quiz-service
call mvn clean package -DskipTests
cd ..\..

echo Building API Gateway...
cd backend\api-gateway
call mvn clean package -DskipTests
cd ..\..

echo Installing Frontend Dependencies...
cd frontend
call npm install
cd ..

echo Build completed! Run 'docker-compose up' to start all services.