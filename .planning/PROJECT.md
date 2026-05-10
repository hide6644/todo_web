# todo_web

## What This Is

A high-performance, decoupled ToDo application built with Spring Boot 4.0.6 (Virtual Threads) and React 19.2 (Form Actions, TanStack Query). 

**Current Version:** v1.0 (Released 2026-05-03)

## Core Value

Enable users to manage a basic list of tasks with zero setup friction using the latest modern stacks and premium UX patterns (optimistic updates, dark mode).

## Requirements

### Validated (v1.0)

- [v1.0] Separate `backend` and `frontend` directory structure
- [v1.0] Backend API for ToDo CRUD (Create, Read, Delete, Toggle)
- [v1.0] In-memory data persistence using H2 database
- [v1.0] Frontend UI with premium "Deep Space" theme
- [v1.0] React 19 native features (Form Actions, Metadata)

### Active (v1.1 Goals)

- [ ] Persistent storage (PostgreSQL) for task durability
- [ ] Task priorities and due dates
- [ ] Multi-user / Session support (Basic Auth)

## Context

- **v1.0 Shipped**: Architecture established, E2E functional.
- **Tech Stack**: Java 25, Spring Boot 4.0.6, React 19.2, TanStack Query v5.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Separate FE/BE folders | User requirement for structural separation | SUCCESS |
| H2 Database | Minimal setup for v1 | SUCCESS |
| React 19 Actions | Modernized form handling | SUCCESS |
| Optimistic Updates | Premium responsiveness | SUCCESS |

---
*Last updated: 2026-05-03 - v1.0 Milestone Complete*
