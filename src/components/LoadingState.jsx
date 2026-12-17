function ListSkeletonCard() {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4 sm:p-5 shadow-xs">
      <div className="flex items-center gap-3.5 sm:gap-4 animate-pulse">
        <div className="w-11 h-11 rounded-full bg-gray-200 dark:bg-gray-800 shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-3.5 bg-gray-200 dark:bg-gray-800 rounded w-3/4" />
          <div className="h-2.5 bg-gray-100 dark:bg-gray-800/70 rounded w-full" />
          <div className="h-2.5 bg-gray-100 dark:bg-gray-800/70 rounded w-1/2" />
        </div>
      </div>
    </div>
  )
}

function DetailSkeleton() {
  return (
    <div className="space-y-5 sm:space-y-6 animate-pulse">
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 sm:p-7 shadow-xs">
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gray-200 dark:bg-gray-800 shrink-0" />
          <div className="space-y-2.5 flex-1">
            <div className="h-5 bg-gray-200 dark:bg-gray-800 rounded w-40 sm:w-48" />
            <div className="h-3.5 bg-gray-100 dark:bg-gray-800/70 rounded w-28 sm:w-32" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 sm:p-6 shadow-xs space-y-4"
          >
            <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-24" />
            <div className="space-y-3 pt-2 border-t border-gray-100 dark:border-gray-800">
              <div className="h-3 bg-gray-100 dark:bg-gray-800/70 rounded w-16" />
              <div className="h-3.5 bg-gray-200 dark:bg-gray-800 rounded w-3/4" />
              <div className="h-3 bg-gray-100 dark:bg-gray-800/70 rounded w-16" />
              <div className="h-3.5 bg-gray-200 dark:bg-gray-800 rounded w-2/3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function LoadingState({ label = 'Loading...', count = 6, variant = 'list' }) {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">{label}</span>
      {variant === 'detail' ? (
        <DetailSkeleton />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {Array.from({ length: count }).map((_, index) => (
            <ListSkeletonCard key={index} />
          ))}
        </div>
      )}
    </div>
  )
}

export default LoadingState
