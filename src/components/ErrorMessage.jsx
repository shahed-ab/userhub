function ErrorMessage({
  title = 'Failed to load data',
  message = 'Something went wrong. Please check your connection and try again.',
}) {
  return (
    <div
      role="alert"
      className="bg-white dark:bg-gray-900 border border-red-400 dark:border-red-500/70 rounded-2xl p-6 sm:p-8 text-center shadow-xs transition-colors"
    >
      <div
        className="w-10 h-10 rounded-full bg-red-50 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto"
        aria-hidden="true"
      >
        <svg
          className="w-5 h-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      </div>
      <h2 className="mt-3 text-base font-semibold text-gray-900 dark:text-gray-100">
        {title}
      </h2>
      <p className="mt-1.5 text-sm text-red-600 dark:text-red-400 max-w-md mx-auto">
        {message}
      </p>
    </div>
  )
}

export default ErrorMessage
