---
phase: 3
slug: core-integration
status: draft
nyquist_compliant: true
wave_0_complete: false
created: 2026-05-03
---

# Phase 3 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Vitest 4.x + React Testing Library |
| **Config file** | `frontend/vitest.config.ts` |
| **Quick run command** | `npx vitest run src/features/tasks` |
| **Full suite command** | `npm test` |
| **Estimated runtime** | ~10 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npx vitest run src/features/tasks`
- **After every plan wave:** Run `npm test`
- **Before `/gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 15 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 03-01-01 | 01 | 0 | — | — | N/A | setup | `ls src/features/tasks` | ✅ W0 | ⬜ pending |
| 03-01-02 | 01 | 1 | UI-01 | — | N/A | integration | `npx vitest run TaskList` | ❌ | ⬜ pending |
| 03-01-03 | 01 | 1 | UI-02 | — | N/A | integration | `npx vitest run TaskInput` | ❌ | ⬜ pending |
| 03-02-01 | 02 | 2 | UI-03 | — | N/A | integration | `npx vitest run TaskItem` | ❌ | ⬜ pending |
| 03-02-02 | 02 | 2 | UI-04 | — | N/A | integration | `npx vitest run TaskItem` | ❌ | ⬜ pending |
| 03-02-03 | 02 | 2 | — | — | N/A | integration | `npx vitest run ErrorHandling` | ❌ | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `src/features/tasks/__tests__/integration.test.tsx` — stubs for UI-01, 02, 03, 04
- [ ] `src/test/server.ts` — MSW server setup
- [ ] `src/test/handlers.ts` — MSW request handlers for tasks API

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| "Empty State" Visuals | D-05 | Subjective aesthetic | Clear all tasks, verify the "Inbox Zero" graphic renders correctly in browser. |
| Premium Transitions | D-06 | Visual timing | Add/delete tasks and verify smooth CSS fade/slide transitions visually. |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references
- [x] No watch-mode flags
- [x] Feedback latency < 15s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
