# Phase 1: Backend Foundation - Context

**Gathered:** 2026-05-03
**Status:** Ready for planning

<domain>
## Phase Boundary

This phase delivers a functional REST API for task management using Spring Boot 4 and H2. It covers the project initialization, data layer, and core service/controller logic for ToDo items.

</domain>

<decisions>
## Implementation Decisions

### Project Metadata
- **D-01:** Group ID: `com.example`
- **D-02:** Artifact ID: `todo-backend`
- **D-03:** Base Package: `com.example.todo`

### API Design
- **D-04:** Base endpoint for tasks: `/api/tasks`
- **D-05:** Task ID type: `Long` (Numeric)

### Database & Configuration
- **D-06:** Use H2 in-memory database.
- **D-07:** Enable H2 web console for debugging.
- **D-08:** Java Version: 21 (required for Virtual Threads).
- **D-09:** Enable Spring Boot Virtual Threads: `spring.threads.virtual.enabled=true`.

### the agent's Discretion
- Project structure within `backend/` directory.
- Choice of Gradle vs Maven (Researcher/Planner will decide standard SB4 practice).

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Level
- `.planning/PROJECT.md` — Core vision and tech stack.
- `.planning/REQUIREMENTS.md` — v1 requirements (API-01..05, DATA-01..02).
- `.planning/ROADMAP.md` — Phase 1 goals and success criteria.

### Research
- `.planning/research/STACK.md` — SB4 + Java 21 recommendations.
- `.planning/research/ARCHITECTURE.md` — Decoupled structure guidelines.
- `.planning/research/PITFALLS.md` — Known issues with SB4/Java 21.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- None (Greenfield project).

### Established Patterns
- None yet.

### Integration Points
- Frontend will eventually connect via `/api/tasks`.

</code_context>

<specifics>
## Specific Ideas

No specific requirements — open to standard approaches as discussed.

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 1-Backend Foundation*
*Context gathered: 2026-05-03*
