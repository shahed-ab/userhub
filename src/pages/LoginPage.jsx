import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import ThemeToggle from '../components/ThemeToggle'
import { useAuth } from '../context/AuthContext'
import { validatePhone } from '../utils/phoneValidation'

function LoginPage() {
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  function handleChange(event) {
    setPhone(event.target.value)
    if (error) {
      setError('')
    }
  }

  function handleSubmit(event) {
    event.preventDefault()

    const validationError = validatePhone(phone)
    if (validationError) {
      setError(validationError)
      return
    }

    const result = login(phone)
    if (!result.success) {
      setError(result.error)
      return
    }

    navigate('/', { replace: true })
  }

  return (
    <main className="relative min-h-screen flex items-center justify-center px-4 py-10 sm:py-12">
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
        <ThemeToggle />
      </div>

      <section className="w-full max-w-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm p-6 sm:p-8 transition-colors">
        <div className="flex items-center justify-center gap-2.5">
          <div
            className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white"
            aria-hidden="true"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5Z" />
            </svg>
          </div>
          <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            UserHub
          </span>
        </div>

        <h1 className="mt-5 text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 text-center">
          Welcome back
        </h1>
        <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400 text-center">
          Enter your phone number to sign in to your account.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5"
            >
              Phone number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={phone}
              onChange={handleChange}
              placeholder="+254712345678"
              autoComplete="tel"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'phone-error' : undefined}
              className={`w-full rounded-lg border bg-white dark:bg-gray-800 px-3.5 py-2.5 text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 transition-colors ${
                error
                  ? 'border-red-500 focus-visible:ring-red-500 focus-visible:border-red-500'
                  : 'border-gray-300 dark:border-gray-700 focus-visible:ring-indigo-500 focus-visible:border-indigo-500'
              }`}
            />
            {error && (
              <p
                id="phone-error"
                role="alert"
                className="mt-2 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400"
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span>{error}</span>
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 transition-colors cursor-pointer"
          >
            Login
          </button>
        </form>
      </section>
    </main>
  )
}

export default LoginPage
