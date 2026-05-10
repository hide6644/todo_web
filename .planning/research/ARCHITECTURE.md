# Architecture Research

**Domain:** Full-stack ToDo App
**Researched:** 2026-05-03
**Confidence:** HIGH

## Recommended Architecture

### 1. Decoupled Multi-Repo/Folder Structure
The project should be split into two primary top-level directories:
- `backend/`: Spring Boot 4 application.
- `frontend/`: React 19 application.

This separation allows for independent scaling, testing, and deployment.

### 2. Feature-Based Organization (Co-location)
Instead of organizing by technical type (e.g., all controllers in one folder), organize by feature:
- `backend/src/main/java/com/example/todo/task/`
  - `TaskController.java`
  - `TaskService.java`
  - `TaskRepository.java`
  - `Task.java` (Entity)
  - `TaskDto.java`

- `frontend/src/features/tasks/`
  - `TaskList.tsx`
  - `TaskItem.tsx`
  - `TaskForm.tsx`
  - `taskApi.ts`
  - `taskTypes.ts`

### 3. API Contract & Type Safety
- **DTOs**: Use Data Transfer Objects in the backend to explicitly define the API surface.
- **TypeScript Interfaces**: Mirror the DTOs in the frontend (`taskTypes.ts`).
- **Communication**: RESTful API over HTTP.

### 4. Development Workflow
- **Vite Proxy**: Route `/api/*` requests from the React dev server (port 5173) to the Spring Boot server (port 8080). This eliminates CORS issues during development.
- **H2 Console**: Enable `/h2-console` in the backend for easy data inspection.

### 5. High-Concurrency Strategy (SB4)
- **Virtual Threads**: Enable virtual threads in `application.properties`:
  ```properties
  spring.threads.virtual.enabled=true
  ```
  This ensures the simple, synchronous code remains highly performant and scalable.

## Diagram

```mermaid
graph TD
    User([User Browser])
    React[React 19 Frontend]
    ViteProxy[Vite Proxy /api]
    SpringBoot[Spring Boot 4 Backend]
    H2[(H2 Database)]

    User <--> React
    React <--> ViteProxy
    ViteProxy <--> SpringBoot
    SpringBoot <--> H2
```

## Security Patterns
- **CORS**: Restricted to the frontend domain in production.
- **Input Validation**: Use Jakarta Bean Validation (`@Valid`) in the backend.

---
*Architecture research for: Full-stack ToDo App*
*Researched: 2026-05-03*
