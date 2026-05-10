---
phase: 1
slug: backend-foundation
status: draft
nyquist_compliant: false
wave_0_complete: false
created: 2026-05-03
---

# Phase 1 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | JUnit 5, Mockito, AssertJ |
| **Config file** | src/test/resources/application-test.properties |
| **Quick run command** | `./mvnw test -Dtest=TaskControllerTest,TaskServiceTest` |
| **Full suite command** | `./mvnw test` |
| **Estimated runtime** | ~30 seconds |

---

## Sampling Rate

- **After every task commit:** Run quick run command
- **After every plan wave:** Run full suite command
- **Before `/gsd-verify-work`:** Full suite must be green
- **Max feedback latency:** 60 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 01-01-01 | 01 | 1 | API-05 | — | Virtual threads enabled | unit | `./mvnw test -Dtest=ConfigTest` | ❌ W0 | ⬜ pending |
| 01-02-01 | 02 | 1 | API-01 | — | List tasks returns list | integ | `./mvnw test -Dtest=TaskControllerTest` | ❌ W0 | ⬜ pending |
| 01-02-02 | 02 | 1 | API-02 | — | Create task returns task | integ | `./mvnw test -Dtest=TaskControllerTest` | ❌ W0 | ⬜ pending |
| 01-02-03 | 02 | 2 | API-03 | — | Update status works | integ | `./mvnw test -Dtest=TaskControllerTest` | ❌ W0 | ⬜ pending |
| 01-02-04 | 02 | 2 | API-04 | — | Delete task works | integ | `./mvnw test -Dtest=TaskControllerTest` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `src/test/java/com/example/todo/TaskControllerTest.java` — API stubs
- [ ] `src/test/java/com/example/todo/TaskServiceTest.java` — Service logic stubs
- [ ] `./mvnw test` — Verify initial build passes

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| H2 Console Access | DATA-01 | Web UI interaction | Start app, visit http://localhost:8080/h2-console |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 60s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending
