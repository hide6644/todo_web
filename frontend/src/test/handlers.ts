import { http, HttpResponse } from 'msw'

// Mock data
export const mockTasks = [
  { id: 1, title: 'Learn React 19', completed: false },
  { id: 2, title: 'Setup TanStack Query', completed: true },
]

export const handlers = [
  http.get('/api/tasks', () => {
    return HttpResponse.json(mockTasks)
  }),

  http.post('/api/tasks', async ({ request }) => {
    const newTask = (await request.json()) as { title: string }
    return HttpResponse.json(
      { id: Math.floor(Math.random() * 10000), ...newTask, completed: false },
      { status: 201 }
    )
  }),

  http.patch('/api/tasks/:id', async ({ params, request }) => {
    const { id } = params
    const updates = (await request.json()) as any
    return HttpResponse.json({ id: Number(id), title: 'Updated Task', ...updates })
  }),

  http.delete('/api/tasks/:id', () => {
    return new HttpResponse(null, { status: 204 })
  }),
]
