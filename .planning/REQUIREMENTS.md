# Requirements: todo_web

**Defined:** 2026-05-03
**Core Value:** Provide a minimal, functional ToDo list to validate the Spring Boot 4 and React 19.2 stack.

## v1 Requirements

Requirements for initial release.

### Backend API (API)

- [ ] **API-01**: Backend provides REST endpoint `GET /api/tasks` to list all tasks.
- [ ] **API-02**: Backend provides REST endpoint `POST /api/tasks` to create a new task.
- [ ] **API-03**: Backend provides REST endpoint `PATCH /api/tasks/{id}` to update task completion status.
- [ ] **API-04**: Backend provides REST endpoint `DELETE /api/tasks/{id}` to remove a task.
- [ ] **API-05**: Backend uses Spring Boot 4.0.6 with Virtual Threads enabled.

### Frontend UI (UI)

- [ ] **UI-01**: Frontend displays a list of active and completed tasks.
- [ ] **UI-02**: Frontend provides a form/input to add a new task title.
- [ ] **UI-03**: Frontend provides a checkbox or toggle to mark tasks as done/undone.
- [ ] **UI-04**: Frontend provides a delete button for each task.
- [ ] **UI-05**: Frontend uses React 19.2 with TanStack Query for state management.

### Data Persistence (DATA)

- [ ] **DATA-01**: Application uses H2 in-memory database for task storage.
- [ ] **DATA-02**: Task schema includes `id`, `title`, and `completed` fields.

## v2 Requirements

### Features

- **FEAT-01**: Task descriptions (long text).
- **FEAT-02**: Task priorities (Low, Medium, High).
- **FEAT-03**: Task due dates.

### Persistence

- **DATA-03**: PostgreSQL persistence for data durability.

## Out of Scope

| Feature | Reason |
|---------|--------|
| User Authentication | Focus on bare-minimum functional CRUD for v1. |
| Search/Filtering | Deferred to v2 for simplicity. |
| Multi-user Support | Single-user local app for initial validation. |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| API-01 | Phase 1 | Pending |
| API-02 | Phase 1 | Pending |
| API-03 | Phase 1 | Pending |
| API-04 | Phase 1 | Pending |
| API-05 | Phase 1 | Pending |
| UI-01 | Phase 3 | Pending |
| UI-02 | Phase 2 | Pending |
| UI-03 | Phase 3 | Pending |
| UI-04 | Phase 3 | Pending |
| UI-05 | Phase 2 | Pending |
| DATA-01 | Phase 1 | Pending |
| DATA-02 | Phase 1 | Pending |

**Coverage:**
- v1 requirements: 12 total
- Mapped to phases: 12
- Unmapped: 0 ✓

---
*Requirements defined: 2026-05-03*
*Last updated: 2026-05-03 after initialization*
