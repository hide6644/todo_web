---
status: investigating
trigger: "Web画面からAddしたらエラーになりました。"
created: 2026-05-03
updated: 2026-05-03
---

# Debug Session: web-add-task-error

## Symptoms
- **Expected behavior**: Task should be added to the list and saved to the backend.
- **Actual behavior**: User reports an error during the "Add" operation.
- **Error messages**: Unknown (needs investigation).
- **Reproduction**: Click "Add" button in the frontend.

## Current Focus
- **hypothesis**: The frontend is unable to reach the backend API, possibly due to the backend not running or a proxy misconfiguration (Vite is running on port 5174 instead of the expected 5173).
- **test**: Check if the backend is running and verify the Vite proxy configuration.
- **expecting**: A 404 or 504 error in the frontend logs if the backend is unreachable.
- **next_action**: Verify backend status and check Vite proxy settings.
- **reasoning_checkpoint**: Initial investigation to narrow down network/proxy issues.

## Evidence
- timestamp: 2026-05-03T14:23:48Z
  observation: Vite reported "Port 5173 is in use, trying another one..." and started on 5174.

## Eliminated
(none)
