# Phase 3: Core Integration - Context

**Gathered:** 2026-05-03
**Status:** Ready for planning

<domain>
## Phase Boundary

This phase delivers a fully functional ToDo application by integrating the React 19 frontend with the Spring Boot 4 backend API. It covers fetching the task list, adding new tasks, toggling completion status, and deleting tasks.

</domain>

<decisions>
## Implementation Decisions

### Data & State Management
- **D-01:** Use **TanStack Query** for all API interactions.
- **D-02:** Implement **Optimistic Updates** for Add, Toggle, and Delete actions to ensure a "premium," instantaneous feel.
- **D-03:** Maintain **Automatic Refetching** on window focus to ensure data consistency across multiple tabs/sessions.

### User Interface & Experience
- **D-04:** Use **Toast Notifications** for non-blocking error feedback (e.g., API failures).
- **D-05:** Implement a **Visual Empty State** (placeholder graphic/message) when the task list is empty.
- **D-06:** Apply smooth **CSS transitions** (fade/slide) for task entry and removal.

### Architecture
- **D-07:** Organize task-related logic within `src/features/tasks` (services, hooks, components).
- **D-08:** Use a centralized `taskService` for all axios/fetch calls to the backend.

### the agent's Discretion
- Choice of animation library (e.g., Framer Motion vs. pure CSS) for transitions.
- Specific visual design of the "Empty State" placeholder.
- Placement and duration of Toast notifications.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Level
- `.planning/PROJECT.md` — Tech stack and premium goals.
- `.planning/REQUIREMENTS.md` — v1 requirements (UI-01, 03, 04).
- `.planning/ROADMAP.md` — Phase 3 goals and success criteria.

### Prior Phase Context
- `.planning/phases/01-backend-foundation/01-CONTEXT.md` — API endpoint definitions.
- `.planning/phases/02-frontend-foundation/02-01-PLAN.md` — Infrastructure setup details.
- `.planning/phases/02-frontend-foundation/02-UI-SPEC.md` — Layout and theme tokens.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `frontend/src/App.tsx` — Layout shell with static input form.
- `frontend/src/styles/base.css` — Theme tokens (Slate/Indigo).
- `backend/src/main/java/com/example/todo/model/Task.java` — Data model reference.

### Established Patterns
- Feature-based structure (`src/features/tasks`).
- Vite proxy configured to `/api`.

### Integration Points
- `GET /api/tasks` -> Fetch list.
- `POST /api/tasks` -> Add task.
- `PATCH /api/tasks/{id}` -> Toggle status.
- `DELETE /api/tasks/{id}` -> Delete task.

</code_context>

<specifics>
## Specific Ideas
- The user confirmed that "rollback" behavior (item reappearing on failure) is acceptable for optimistic updates.

</specifics>

<deferred>
## Deferred Ideas
- None — all discussed items were within v1 scope.

</deferred>

---

*Phase: 3-Core Integration*
*Context gathered: 2026-05-03*
