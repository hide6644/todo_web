# Research Summary: Full-stack ToDo App

**Date:** 2026-05-03
**Status:** COMPLETE
**Confidence:** HIGH

## Executive Summary
The research confirms that a **Spring Boot 4.0.6** and **React 19.2** stack is highly effective for a modern, high-performance ToDo application. By leveraging Java 21+ **Virtual Threads** and the **React Compiler**, we can build a system that is both simple to develop and extremely scalable.

## Key Findings

### 1. Stack Recommendations
- **Backend**: Spring Boot 4.0.6, Java 21, H2 (In-memory), Maven/Gradle.
- **Frontend**: React 19.2, Vite, TypeScript, TanStack Query.

### 2. Architectural Choices
- **Decoupled**: Separate `backend/` and `frontend/` folders.
- **Proxying**: Use Vite Proxy to handle API requests and avoid CORS issues in development.
- **Organization**: Co-locate logic and state by feature.

### 3. Critical Pitfalls
- **CORS**: Avoid manual config; use proxy.
- **Java 21**: Virtual threads are powerful but require compatible drivers (H2 is compatible).
- **React 19**: Move away from manual memoization.

## Recommended Next Steps
1. Initialize the `backend/` project using Spring Initializr with SB 4.0.6.
2. Initialize the `frontend/` project using Vite with the React-TS template.
3. Configure the Vite proxy to route API calls to the backend.
4. Implement the core CRUD requirements.

---
*Research synthesized for: todo_web*
*Date: 2026-05-03*
