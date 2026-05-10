---
quick_id: remove-unused-react
slug: remove-unused-react
date: 2026-05-03
status: in-progress
---

# Quick Task: Remove Unused React Declarations

Clean up `import React` statements that are no longer needed with the modern JSX transform and React 19.

## Proposed Changes

### [MODIFY] [ToastContext.tsx](file:///home/hide6644/vscode/todo_web/frontend/src/components/Toast/ToastContext.tsx)
- Remove `React` from the named imports from 'react'.

### [MODIFY] [TaskInput.tsx](file:///home/hide6644/vscode/todo_web/frontend/src/features/tasks/components/TaskInput.tsx)
- Remove `import React from 'react';` entirely.

## Verification Plan

### Automated Tests
- `npm test` — Ensure no breaking changes.
