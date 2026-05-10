# Features Research

**Domain:** Full-stack ToDo App
**Researched:** 2026-05-03
**Confidence:** HIGH

## Core v1 Features (Bare Minimum)

### 1. Task Management (CRUD)
- **Create**: Add new tasks with a title/description.
- **Read**: List all active tasks.
- **Update**: Mark tasks as "Completed" or "Active".
- **Delete**: Remove tasks from the list.

### 2. State Management
- Persistent list view that updates immediately upon action (using TanStack Query for optimistic updates).
- Clear visual distinction between completed and active tasks.

## Standard Features (v2+)

### 1. Enhanced Task Details
- **Due Dates**: Ability to set deadlines.
- **Priorities**: High/Medium/Low markers.
- **Tags/Categories**: Grouping related tasks.

### 2. User Experience
- **Search**: Filter tasks by title.
- **Sorting**: Order by date created or priority.
- **Bulk Actions**: Delete all completed tasks.

### 3. Persistence
- Migration from H2 to PostgreSQL for data durability.

## Competitive Comparison

| Feature | Basic ToDo | Standard (Trello/Todoist) | GSD Recommended v1 |
|---------|------------|---------------------------|-------------------|
| Create/Delete | Yes | Yes | Yes |
| Mark as Done | Yes | Yes | Yes |
| Labels | No | Yes | No (Out of Scope) |
| Due Dates | No | Yes | No (Out of Scope) |
| Multi-user | No | Yes | No (Out of Scope) |

---
*Features research for: Full-stack ToDo App*
*Researched: 2026-05-03*
