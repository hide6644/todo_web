---
phase: 2
slug: frontend-foundation
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-05-03
---

# Phase 2 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Vitest 3.x, React Testing Library, MSW |
| **Config file** | vitest.config.ts (Created in Wave 0) |
| **Quick run command** | `npm test -- src/features/tasks` |
| **Full suite command** | `npm test` |
| **Estimated runtime** | ~10 seconds |

---

## Sampling Rate

- **After every task commit:** Run `npm test -- src/features/tasks`
- **After every plan wave:** Run `npm test`
- **Before /gsd-verify-work:** Full suite must be green
- **Max feedback latency:** 30 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 02-01-01 | 01 | 0 | UI-05 | — | Vitest/RTL installed | unit | `npm test -- --version` | ❌ W0 | ⬜ pending |
| 02-01-02 | 01 | 1 | UI-02 | — | Proxy routes /api correctly | integ | `npm test -- src/test/proxy.test.ts` | ❌ W0 | ⬜ pending |
| 02-01-03 | 01 | 1 | UI-01 | — | App renders shell | unit | `npm test -- src/App.test.tsx` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `package.json` — vitest, @testing-library/react, jsdom, msw dependencies
- [ ] `vitest.config.ts` — test configuration
- [ ] `src/test/setup.ts` — RTL and MSW setup
- [ ] `src/App.test.tsx` — Smoke test for UI shell

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Browser Render | UI-05 | Visual verification | Run `npm run dev`, visit http://localhost:5173, verify Dark Mode |

---

## Validation Sign-Off

- [ ] All tasks have <automated> verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 30s
- [ ] nyquist_compliant: true set in frontmatter

**Approval:** pending
