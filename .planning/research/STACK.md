# Stack Research

**Domain:** Full-stack ToDo App
**Researched:** 2026-05-03
**Confidence:** HIGH

## Recommended Stack

### Core Technologies

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| Spring Boot | 4.0.6 | Backend Framework | Latest GA release; optimized for Virtual Threads (Java 21+). |
| React | 19.2 | Frontend Library | Latest stable release with React Compiler and `<Activity />` support. |
| Java | 21+ | Runtime | Required for Virtual Threads (Project Loom) support in Spring Boot 4. |
| Vite | Latest | Frontend Build Tool | Standard for React 19; fast HMR and easy proxy configuration. |
| H2 Database | Latest | Persistence | In-memory database, zero-config for "bare minimum" v1. |

### Supporting Libraries

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| TanStack Query | v5+ | Server State | Handling API requests, caching, and loading states in React. |
| Spring Boot Actuator | 4.0.6 | Observability | Health checks and application monitoring. |
| Lombok | Latest | Boilerplate Reduction | Simplifying Java DTOs and entities. |

### Development Tools

| Tool | Purpose | Notes |
|------|---------|-------|
| Vite Proxy | CORS Handling | Configured in `vite.config.ts` to route `/api` to backend. |
| Spring Boot Docker Compose | Dev Infrastructure | Simplifies future transition to persistent databases (PostgreSQL). |

## Installation

```bash
# Frontend (React 19.2 + Vite)
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install @tanstack/react-query

# Backend (Spring Boot 4.0.6)
# Use Spring Initializr (start.spring.io) with:
# - Project: Maven/Gradle
# - Language: Java 21
# - Spring Boot: 4.0.6
# - Dependencies: Web, H2, Lombok, Actuator
```

## Alternatives Considered

| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|-------------------------|
| H2 Database | PostgreSQL | Use when data needs to persist across application restarts. |
| Virtual Threads | WebFlux | Use only for extremely high-concurrency non-blocking I/O where Virtual Threads aren't sufficient. |
| Vite Proxy | CORS Config (Java) | Use if the frontend is hosted on a different domain than the backend in production. |

## What NOT to Use

| Avoid | Why | Use Instead |
|-------|-----|-------------|
| Manual memoization | React Compiler in 19.2 handles this automatically. | Rely on the compiler. |
| Axios (Global) | TanStack Query provides better caching and state sync. | TanStack Query + Fetch API. |
| Spring Boot 3.x | SB4 provides native support for the latest Java features. | Spring Boot 4.0.6. |

## Version Compatibility

| Package A | Compatible With | Notes |
|-----------|-----------------|-------|
| Spring Boot 4.0.6 | Java 21+ | Required for virtual threads support. |
| React 19.2 | Vite 5/6 | Ensure Vite is updated for the React Compiler. |

## Sources

- Official Spring Blog — Spring Boot 4.0.6 release notes.
- React.dev — React 19.2 feature overview.
- 2026 Developer Survey — Current full-stack architecture trends.

---
*Stack research for: Full-stack ToDo App*
*Researched: 2026-05-03*
