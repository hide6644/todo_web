# Pitfalls Research

**Domain:** Full-stack ToDo App
**Researched:** 2026-05-03
**Confidence:** HIGH

## Known Issues & Gotchas

### 1. Spring Boot 4 + Java 21+ Integration
- **Virtual Thread Leaks**: Ensure that libraries used (especially database drivers) are compatible with virtual threads to avoid "pinning" issues where a virtual thread blocks a carrier thread.
- **Dependency Versioning**: Some older Spring Boot 3 dependencies may not be fully compatible with SB4's internal changes. Always use the `spring-boot-starter-parent` to manage versions.

### 2. React 19.2 Patterns
- **Manual memoization**: Using `useMemo` or `useCallback` is largely unnecessary with the React Compiler. Over-using them can lead to stale closures or unnecessary complexity.
- **`<Activity />` Component**: Improper use of the Activity component can lead to hidden components consuming memory or background resources if not managed correctly.

### 3. Full-Stack Integration
- **CORS Errors**: The most common point of failure. Avoid setting `Access-Control-Allow-Origin: *` in production. Use the Vite Proxy in development to mirror production environment structure.
- **DTO Mismatch**: If the backend DTO changes but the frontend TypeScript interface is not updated, it leads to silent failures or runtime errors in the UI.

## Mitigation Strategies

| Risk | Mitigation |
|------|------------|
| CORS issues | Configure `vite.config.ts` proxy for all `/api` requests. |
| Type drift | Use a shared directory or automated tool to sync Java DTOs to TS interfaces. |
| Persistence loss | Remember that H2 data is lost on every application restart. Use a file-based H2 or PostgreSQL for persistence beyond dev. |
| SB4 Migration | Review the Spring Boot 4 Migration Guide for breaking changes from 3.x (especially around security and property naming). |

---
*Pitfalls research for: Full-stack ToDo App*
*Researched: 2026-05-03*
