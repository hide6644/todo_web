import '@testing-library/jest-dom/vitest'
import { beforeAll, afterEach, afterAll } from 'vitest'
import { server } from './server'

// Start server before all tests
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))

//  Reset handlers after each test `important for optimistic update tests`
afterEach(() => server.resetHandlers())

//  Clean up after all tests
afterAll(() => server.close())
