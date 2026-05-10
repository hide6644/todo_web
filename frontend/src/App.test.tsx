import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ToastProvider } from './components/Toast/ToastContext'
import App from './App'

const createQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
})

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={createQueryClient()}>
    <ToastProvider>
      {children}
    </ToastProvider>
  </QueryClientProvider>
)

describe('App Shell', () => {
  it('renders the tasks title', () => {
    render(<App />, { wrapper })
    expect(screen.getByRole('heading', { name: /Tasks/i })).toBeInTheDocument()
  })

  it('renders the task input shell', () => {
    render(<App />, { wrapper })
    expect(screen.getByPlaceholderText(/What needs to be done\?/i)).toBeInTheDocument()
  })
})
