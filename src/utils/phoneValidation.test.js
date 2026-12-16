import { validatePhone } from './phoneValidation'

describe('validatePhone', () => {
  test('returns required error when input is empty or whitespace', () => {
    expect(validatePhone('')).toBe('Phone number is required.')
    expect(validatePhone('   ')).toBe('Phone number is required.')
  })

  test('returns format error when number does not start with +254', () => {
    expect(validatePhone('0712345678')).toBe(
      'Please enter a valid phone number (e.g. +254712345678).',
    )
    expect(validatePhone('254712345678')).toBe(
      'Please enter a valid phone number (e.g. +254712345678).',
    )
  })

  test('returns format error when digit count after +254 is not 9', () => {
    expect(validatePhone('+2547123')).toBe(
      'Please enter a valid phone number (e.g. +254712345678).',
    )
    expect(validatePhone('+2547123456789')).toBe(
      'Please enter a valid phone number (e.g. +254712345678).',
    )
  })

  test('returns format error when non-digit characters are included', () => {
    expect(validatePhone('+25471234abc')).toBe(
      'Please enter a valid phone number (e.g. +254712345678).',
    )
  })

  test('returns empty string for valid +254 phone numbers', () => {
    expect(validatePhone('+254712345678')).toBe('')
    expect(validatePhone('  +254712345678  ')).toBe('')
  })
})
