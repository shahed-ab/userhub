import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'

const MOCK_USERS = [
  {
    id: 1,
    name: 'Amara Mwangi',
    email: 'amara.mwangi@savannahpay.co.ke',
    company: { name: 'Savannah Pay' },
  },
  {
    id: 2,
    name: 'David Ochieng',
    email: 'david.ochieng@riftcloud.io',
    company: { name: 'RiftCloud Systems' },
  },
  {
    id: 3,
    name: 'Faith Wanjiku',
    email: 'faith@kilimanihealth.org',
    company: { name: 'Kilimani Health' },
  },
]

function renderAuthenticatedUsersPage() {
  localStorage.setItem(
    'userhub_auth',
    JSON.stringify({ phone: '+254712345678' }),
  )

  return render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>,
  )
}

describe('UsersPage and search functionality', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  test('shows loading skeleton and then renders fetched users', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(MOCK_USERS),
      }),
    )

    renderAuthenticatedUsersPage()

    expect(screen.getByRole('status')).toHaveTextContent('Loading users...')

    expect(await screen.findByText('Amara Mwangi')).toBeInTheDocument()
    expect(screen.getByText('David Ochieng')).toBeInTheDocument()
    expect(screen.getByText('Faith Wanjiku')).toBeInTheDocument()
  })

  test('filters users while typing by name, email, or company', async () => {
    const user = userEvent.setup()

    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(MOCK_USERS),
      }),
    )

    renderAuthenticatedUsersPage()
    await screen.findByText('Amara Mwangi')

    const searchInput = screen.getByPlaceholderText(
      /search by name, email, or company/i,
    )

    // Filter by name
    await user.type(searchInput, 'Amara')
    expect(screen.getByText('Amara Mwangi')).toBeInTheDocument()
    expect(screen.queryByText('David Ochieng')).not.toBeInTheDocument()

    // Filter by email
    await user.clear(searchInput)
    await user.type(searchInput, 'riftcloud.io')
    expect(screen.getByText('David Ochieng')).toBeInTheDocument()
    expect(screen.queryByText('Amara Mwangi')).not.toBeInTheDocument()

    // Filter by company
    await user.clear(searchInput)
    await user.type(searchInput, 'Kilimani Health')
    expect(screen.getByText('Faith Wanjiku')).toBeInTheDocument()
    expect(screen.queryByText('David Ochieng')).not.toBeInTheDocument()
  })

  test('shows empty state when no users match search query', async () => {
    const user = userEvent.setup()

    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(MOCK_USERS),
      }),
    )

    renderAuthenticatedUsersPage()
    await screen.findByText('Amara Mwangi')

    const searchInput = screen.getByPlaceholderText(
      /search by name, email, or company/i,
    )
    await user.type(searchInput, 'nonexistent')

    expect(screen.getByText('No users found')).toBeInTheDocument()
  })

  test('shows error message without a retry button when fetch fails', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false,
        status: 500,
      }),
    )

    renderAuthenticatedUsersPage()

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Failed to load users',
    )
    expect(
      screen.queryByRole('button', { name: /retry/i }),
    ).not.toBeInTheDocument()
  })
})
