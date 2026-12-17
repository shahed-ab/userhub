import { Link } from 'react-router-dom'
import { getInitials } from '../utils/getInitials'

function UserCard({ user }) {
  const initials = getInitials(user.name)

  return (
    <Link
      to={`/users/${user.id}`}
      className="block bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4 sm:p-5 shadow-xs hover:border-indigo-300 dark:hover:border-indigo-500/60 hover:shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
    >
      <div className="flex items-center gap-3.5 sm:gap-4">
        <div
          className="w-11 h-11 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 flex items-center justify-center text-sm font-semibold shrink-0"
          aria-hidden="true"
        >
          {initials}
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">
            {user.name}
          </h2>
          <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400 truncate">
            {user.email}
          </p>
          <div className="mt-1.5 flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
            <svg
              className="w-3.5 h-3.5 text-gray-400 dark:text-gray-500 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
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
            <span className="truncate">{user.company?.name}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default UserCard
