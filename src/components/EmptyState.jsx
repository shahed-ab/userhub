function EmptyState({
  title = 'No users found',
  message = 'Try adjusting your search terms or clearing the filter to see all users.',
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-10 text-center shadow-xs">
      <div
        className="w-10 h-10 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center mx-auto"
        aria-hidden="true"
      >
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </div>
      <h2 className="mt-3 text-base font-semibold text-gray-900">{title}</h2>
      <p className="mt-1.5 text-sm text-gray-500 max-w-sm mx-auto">{message}</p>
    </div>
  )
}

export default EmptyState
