import { render, screen } from '@testing-library/react'
import App from './App'

test('renders the heading', () => {
  render(<App />)
  expect(screen.getByText(/Hello from Ebad/i)).toBeInTheDocument()
})

test('shows the build label', () => {
  render(<App />)
  expect(screen.getByText(/Build: v2/)).toBeInTheDocument()
})
