import { useState } from 'react'
import EmptyState from '../components/EmptyState'
import ErrorMessage from '../components/ErrorMessage'
import Header from '../components/Header'
import LoadingState from '../components/LoadingState'
import SearchBar from '../components/SearchBar'
import UserCard from '../components/UserCard'
import { useFetch } from '../hooks/useFetch'
import { getUsers } from '../services/userService'

function UsersPage() {
  const { data: users, loading, error } = useFetch(getUsers)
  const [searchQuery, setSearchQuery] = useState('')

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const filteredUsers = (users ?? []).filter((user) => {
    if (!normalizedQuery) {
      return true
    }

    const name = user.name?.toLowerCase() ?? ''
    const email = user.email?.toLowerCase() ?? ''
    const company = user.company?.name?.toLowerCase() ?? ''

    return (
      name.includes(normalizedQuery) ||
      email.includes(normalizedQuery) ||
      company.includes(normalizedQuery)
    )
  })

  return (
    <div className="min-h-screen">
      <Header />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100">
            Users
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Browse and search active members across your organization.
          </p>
        </div>

        <div className="mt-5 sm:mt-6">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        <div className="mt-5 sm:mt-6">
          {loading && <LoadingState label="Loading users..." />}

          {!loading && error && (
            <ErrorMessage
              title="Failed to load users"
              message="We could not reach the UserHub directory. Check your connection and try again."
            />
          )}

          {!loading && !error && filteredUsers.length === 0 && <EmptyState />}

          {!loading && !error && filteredUsers.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
              {filteredUsers.map((user) => (
                <UserCard key={user.id} user={user} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default UsersPage
