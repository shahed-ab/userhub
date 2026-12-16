const KENYA_PHONE_REGEX = /^\+254\d{9}$/

/**
 * Validates a phone number for required presence and +254XXXXXXXXX format.
 * Returns an empty string when valid, or a user-facing error message.
 */
export function validatePhone(phone) {
  const trimmed = typeof phone === 'string' ? phone.trim() : ''

  if (!trimmed) {
    return 'Phone number is required.'
  }

  if (!KENYA_PHONE_REGEX.test(trimmed)) {
    return 'Please enter a valid phone number (e.g. +254712345678).'
  }

  return ''
}
