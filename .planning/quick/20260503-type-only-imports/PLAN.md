---
quick_id: type-only-imports
slug: type-only-imports
date: 2026-05-03
status: in-progress
---

# Quick Task: Fix Type-Only Import Requirements

Enforce `import type` for TypeScript types to comply with `verbatimModuleSyntax` and improve compilation performance.

## Proposed Changes

### [MODIFY] [ToastContext.tsx](file:///home/hide6644/vscode/todo_web/frontend/src/components/Toast/ToastContext.tsx)
- Use `type ReactNode` in the react import.

### [MODIFY] [useTasks.ts](file:///home/hide6644/vscode/todo_web/frontend/src/features/tasks/hooks/useTasks.ts)
- Use `type Task` in the taskService import.

### [MODIFY] [TaskItem.tsx](file:///home/hide6644/vscode/todo_web/frontend/src/features/tasks/components/TaskItem.tsx)
- Use `import type { Task }` for the taskService import.

## Verification Plan

### Automated Tests
- `npm run build` (or `tsc`) — Ensure no TypeScript errors remain.
