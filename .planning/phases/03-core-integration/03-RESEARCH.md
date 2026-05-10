# Phase 3: Core Integration - Research

**Date:** 2026-05-03
**Status:** Complete

## Technical Approach: React 19 + TanStack Query 5

This phase focuses on the full-stack integration of task management.

### 1. Data Flow Architecture

We will adopt a layered approach within `src/features/tasks`:
- **Services (`services/taskService.ts`)**: Pure async functions using `fetch` or `axios` for API communication.
- **Hooks (`hooks/useTasks.ts`)**: Custom hooks encapsulating `useQuery` and `useMutation` logic.
- **Components**: UI components that consume hooks and handle user interaction.

### 2. Optimistic Updates Pattern (TQ v5)

To achieve the "premium" feel defined in `03-CONTEXT.md`, mutations will follow the standard optimistic update pattern:

```typescript
const mutation = useMutation({
  mutationFn: updateTask,
  onMutate: async (newTask) => {
    // 1. Cancel outgoing refetches
    await queryClient.cancelQueries({ queryKey: ['tasks'] });
    // 2. Snapshot the previous value
    const previousTasks = queryClient.getQueryData(['tasks']);
    // 3. Optimistically update to the new value
    queryClient.setQueryData(['tasks'], (old) => [...old, newTask]);
    // 4. Return context with snapshot
    return { previousTasks };
  },
  onError: (err, newTask, context) => {
    // 5. Rollback to snapshot on error
    queryClient.setQueryData(['tasks'], context.previousTasks);
    showToast('Failed to update task', 'error');
  },
  onSettled: () => {
    // 6. Always refetch after error or success to sync with server
    queryClient.invalidateQueries({ queryKey: ['tasks'] });
  },
});
```

### 3. API Integration Points

Based on `01-CONTEXT.md`:
- `GET /api/tasks` -> Returns `Task[]`
- `POST /api/tasks` -> Accepts `{ title: string }`, returns created `Task`
- `PATCH /api/tasks/{id}` -> Accepts `{ completed: boolean }`, returns updated `Task`
- `DELETE /api/tasks/{id}` -> Returns `204 No Content`

### 4. Validation Strategy (Nyquist)

#### Automated Verification
- **Unit Tests**: Test `taskService` logic and hook state transitions.
- **Integration Tests**: Use **MSW (Mock Service Worker)** to simulate backend responses and verify:
  - Initial list loading (empty and populated).
  - Successful creation/toggle/delete.
  - Error handling and optimistic rollback (by forcing MSW 500 errors).

#### Manual Verification
- Visual confirmation of the "Empty State" placeholder.
- Visual confirmation of "Toast" notifications on simulated network failure.
- End-to-end flow from frontend to backend (running both servers).

### 5. Component Structure
- `TaskList`: Container that handles fetching and empty states.
- `TaskItem`: Individual item with toggle and delete buttons.
- `TaskInput`: Controlled or uncontrolled input that triggers the `add` mutation.

## Potential Pitfalls
- **Race Conditions**: Multiple simultaneous mutations (e.g., rapid toggling) can lead to inconsistent state if `cancelQueries` is not handled correctly.
- **ID Management**: Optimistic "Add" actions must generate a temporary ID (or use the title as key) until the server returns the actual ID.

## Canonical References
- [TanStack Query Optimistic Updates Docs](https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates)
- [React 19 Migration Guide](https://react.dev/blog/2024/04/25/react-19)
- [MSW for Integration Testing](https://mswjs.io/docs/getting-started)
