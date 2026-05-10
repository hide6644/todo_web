import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './App'

const queryClient = new QueryClient()

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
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
