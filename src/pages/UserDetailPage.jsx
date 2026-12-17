import { Link, useParams } from 'react-router-dom'
import ErrorMessage from '../components/ErrorMessage'
import Header from '../components/Header'
import LoadingState from '../components/LoadingState'
import { useFetch } from '../hooks/useFetch'
import { getUserById } from '../services/userService'
import { getInitials } from '../utils/getInitials'

function DetailCard({ title, icon, children }) {
  return (
    <section className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 sm:p-6 shadow-xs transition-colors">
      <h2 className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-gray-100 pb-3 border-b border-gray-100 dark:border-gray-800">
        <span className="text-indigo-600 dark:text-indigo-400" aria-hidden="true">
          {icon}
        </span>
        <span>{title}</span>
      </h2>
      <dl className="mt-4 space-y-3.5">{children}</dl>
    </section>
  )
}

function DetailField({ label, value }) {
  return (
    <div>
      <dt className="text-xs font-medium text-gray-500 dark:text-gray-400">
        {label}
      </dt>
      <dd className="mt-0.5 text-sm text-gray-900 dark:text-gray-100 break-words">
        {value || '—'}
      </dd>
    </div>
  )
}

function UserDetailPage() {
  const { id } = useParams()
  const {
    data: user,
    loading,
    error,
  } = useFetch((options) => getUserById(id, options), [id])

  const streetAddress = [user?.address?.street, user?.address?.suite]
    .filter(Boolean)
    .join(', ')

  const websiteHref = user?.website
    ? user.website.startsWith('http')
      ? user.website
      : `https://${user.website}`
    : ''

  return (
    <div className="min-h-screen">
      <Header />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-md"
        >
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          <span>Back to users</span>
        </Link>

        <div className="mt-5">
          {loading && (
            <LoadingState variant="detail" label="Loading user details..." />
          )}

          {!loading && error && (
            <ErrorMessage
              title="Failed to load user"
              message="We could not load this user's details. Check your connection or return to the users list."
            />
          )}

          {!loading && !error && !user && (
            <ErrorMessage
              title="User not found"
              message="We could not find a user with that ID."
            />
          )}

          {!loading && !error && user && (
            <div className="space-y-5 sm:space-y-6">
              <section className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 sm:p-7 shadow-xs transition-colors">
                <div className="flex items-center gap-4 sm:gap-5">
                  <div
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 flex items-center justify-center text-lg sm:text-xl font-bold shrink-0"
                    aria-hidden="true"
                  >
                    {getInitials(user.name)}
                  </div>
                  <div className="min-w-0">
                    <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 break-words">
                      {user.name}
                    </h1>
                    <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400 truncate">
                      @{user.username}
                    </p>
                  </div>
                </div>
              </section>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                <DetailCard
                  title="Contact"
                  icon={
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <circle cx="8" cy="10" r="2" />
                      <path d="M5 16c.5-1.5 1.8-2.5 3-2.5s2.5 1 3 2.5" />
                      <line x1="14" y1="10" x2="19" y2="10" />
                      <line x1="14" y1="14" x2="19" y2="14" />
                    </svg>
                  }
                >
                  <DetailField label="Email" value={user.email} />
                  <DetailField label="Phone" value={user.phone} />
                  <DetailField
                    label="Website"
                    value={
                      user.website ? (
                        <a
                          href={websiteHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-indigo-600 dark:text-indigo-400 hover:underline break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-xs"
                        >
                          {user.website}
                        </a>
                      ) : null
                    }
                  />
                </DetailCard>

                <DetailCard
                  title="Company"
                  icon={
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
                      <line x1="9" y1="6" x2="9" y2="6.01" />
                      <line x1="15" y1="6" x2="15" y2="6.01" />
                      <line x1="9" y1="10" x2="9" y2="10.01" />
                      <line x1="15" y1="10" x2="15" y2="10.01" />
                      <line x1="9" y1="14" x2="9" y2="14.01" />
                      <line x1="15" y1="14" x2="15" y2="14.01" />
                      <path d="M9 22v-4h6v4" />
                    </svg>
                  }
                >
                  <DetailField label="Name" value={user.company?.name} />
                  <DetailField
                    label="Catch phrase"
                    value={user.company?.catchPhrase}
                  />
                </DetailCard>

                <DetailCard
                  title="Address"
                  icon={
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  }
                >
                  <DetailField label="Street" value={streetAddress} />
                  <DetailField label="City" value={user.address?.city} />
                  <DetailField label="Zipcode" value={user.address?.zipcode} />
                </DetailCard>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default UserDetailPage
