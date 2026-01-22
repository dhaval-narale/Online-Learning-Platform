# Online Learning Platform

A microservices-based online learning platform built with Spring Boot and React.

## Architecture

### Backend Microservices
- **User Service** (Port 8081): User authentication and management
- **Course Service** (Port 8082): Course and lesson management
- **Quiz Service** (Port 8083): Quiz and submission handling
- **API Gateway** (Port 8080): Request routing and security
- **Config Server** (Port 8888): Centralized configuration

### Frontend
- **React App** (Port 3000): User interface with role-based access

### Database
- **MySQL**: Persistent data storage

## Quick Start

### Backend
```bash
cd backend
# Start each service
cd user-service && mvn spring-boot:run
cd course-service && mvn spring-boot:run
cd quiz-service && mvn spring-boot:run
cd api-gateway && mvn spring-boot:run
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## API Endpoints

- GET /api/courses?tag&page&size
- POST /api/courses (INSTRUCTOR)
- PUT /api/courses/{id} (owner or ADMIN)
- POST /api/courses/{id}/publish (ADMIN)
- POST /api/courses/{id}/enroll
- GET /api/lessons/{id}
- POST /api/lessons/{id}/quiz/submit

## Roles
- **Student**: Enroll in courses, take quizzes
- **Instructor**: Create and manage courses
- **Admin**: Full system access