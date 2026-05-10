# todo_web

## What This Is

A simple, bare-minimum ToDo application designed to get a functional system running quickly. It features a separate Spring Boot 4 backend and a React 19.2 frontend, using an in-memory database for rapid setup.

## Core Value

Enable users to manage a basic list of tasks with zero setup friction using the latest Spring Boot and React versions.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Separate `backend` and `frontend` directory structure
- [ ] Backend API for ToDo CRUD (Create, Read, Delete)
- [ ] In-memory data persistence using H2 database
- [ ] Frontend UI to list, add, and remove tasks
- [ ] Spring Boot 4.0.6 and React 19.2 integration

### Out of Scope

- User authentication — [Bare minimum requirement for v1]
- Persistent external databases (e.g., PostgreSQL) — [H2 preferred for initial setup speed]
- Advanced task management (tags, priorities, deadlines) — [Keep v1 focused on core functionality]

## Context

- The project uses the newly released Spring Boot 4.0.6.
- The goal is a "bare minimum" functional app to establish the architecture.
- Frontend and backend are decoupled into separate folders.

## Constraints

- **Tech Stack**: Spring Boot 4.0.6, React 19.2 — Required by user.
- **Architecture**: Decoupled (Separate backend/frontend folders) — Required by user.
- **Database**: H2 (In-memory) — Chosen for initial simplicity.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Separate FE/BE folders | User requirement for structural separation | — Pending |
| H2 Database | Minimal setup for v1 | — Pending |
| Spring Boot 4.0.6 | Use latest stable release | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-05-03 after initialization*
