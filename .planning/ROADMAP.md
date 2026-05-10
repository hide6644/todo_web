# Roadmap: todo_web

## Overview

This roadmap takes us from a blank slate to a functional, decoupled ToDo application. We'll build the Spring Boot 4 backend first, followed by the React 19 frontend, and finally integrate them into a seamless user experience.

## Phases

- [ ] **Phase 1: Backend Foundation** - Initialize Spring Boot 4 and implement REST API with H2.
- [ ] **Phase 2: Frontend Foundation** - Initialize React 19 and set up the development proxy.
- [ ] **Phase 3: Core Integration** - Connect the UI to the API and implement full CRUD functionality.

## Phase Details

### Phase 1: Backend Foundation
**Goal**: A functional REST API for task management using Spring Boot 4 and H2.
**Depends on**: Nothing
**Requirements**: API-01, API-02, API-03, API-04, API-05, DATA-01, DATA-02
**Success Criteria**:
  1. Backend server starts successfully on port 8080.
  2. `/api/tasks` endpoint returns an empty list (initially).
  3. POST request to `/api/tasks` creates a task in the H2 database.
  4. Virtual threads are enabled and active.
**Plans**: 2 plans

Plans:
- [ ] 01-01: Initialize Spring Boot 4 project and configure H2/Virtual Threads.
- [ ] 01-02: Implement Task entity and REST controller.

### Phase 2: Frontend Foundation
**Goal**: A React 19 application with Vite proxy configured to communicate with the backend.
**Depends on**: Phase 1
**Requirements**: UI-02, UI-05
**Success Criteria**:
  1. Frontend server starts successfully on port 5173.
  2. Vite proxy routes `/api` requests to the backend without CORS errors.
  3. Basic UI shell is visible in the browser.
**Plans**: 1 plan

Plans:
- [ ] 02-01: Initialize React 19 project and configure Vite Proxy.

### Phase 3: Core Integration
**Goal**: A fully functional ToDo app where the UI manages tasks via the Backend API.
**Depends on**: Phase 2
**Requirements**: UI-01, UI-03, UI-04
**Success Criteria**:
  1. User can view a list of tasks fetched from the backend.
  2. User can add, delete, and toggle tasks from the UI.
  3. UI updates reflect database state accurately.
**Plans**: 2 plans

Plans:
- [ ] 03-01: Implement task fetching and addition using TanStack Query.
- [ ] 03-02: Implement task deletion and status toggling.

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Backend Foundation | 0/2 | Not started | - |
| 2. Frontend Foundation | 0/1 | Not started | - |
| 3. Core Integration | 0/2 | Not started | - |

---
*Roadmap defined: 2026-05-03*
*Last updated: 2026-05-03 after initialization*
