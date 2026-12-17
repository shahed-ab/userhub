import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'

describe('LoginPage and authentication flow', () => {
  beforeEach(() => {
    localStorage.clear()
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      }),
    )
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  test('redirects unauthenticated users from protected route to /login', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>,
    )

    expect(
      screen.getByRole('heading', { name: /welcome back/i }),
    ).toBeInTheDocument()
  })

  test('shows required error when submitting an empty phone number', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter initialEntries={['/login']}>
        <App />
      </MemoryRouter>,
    )

    await user.click(screen.getByRole('button', { name: /login/i }))

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Phone number is required.',
    )
  })

  test('shows format error for invalid +254 phone numbers', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter initialEntries={['/login']}>
        <App />
      </MemoryRouter>,
    )

    await user.type(screen.getByLabelText(/phone number/i), '+2547123')
    await user.click(screen.getByRole('button', { name: /login/i }))

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please enter a valid phone number (e.g. +254712345678).',
    )
  })

  test('shows error for valid format that does not match mock user phone', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter initialEntries={['/login']}>
        <App />
      </MemoryRouter>,
    )

    await user.type(screen.getByLabelText(/phone number/i), '+254799999999')
    await user.click(screen.getByRole('button', { name: /login/i }))

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Invalid credentials. Please use +254712345678.',
    )
  })

  test('logs in with +254712345678, redirects to main page, and supports logout', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter initialEntries={['/login']}>
        <App />
      </MemoryRouter>,
    )

    await user.type(screen.getByLabelText(/phone number/i), '+254712345678')
    await user.click(screen.getByRole('button', { name: /login/i }))

    expect(
      await screen.findByRole('heading', { name: /^users$/i }),
    ).toBeInTheDocument()
    expect(localStorage.getItem('userhub_auth')).toContain('+254712345678')

    await user.click(screen.getByRole('button', { name: /logout/i }))

    expect(
      screen.getByRole('heading', { name: /welcome back/i }),
    ).toBeInTheDocument()
    expect(localStorage.getItem('userhub_auth')).toBeNull()
  })
})
