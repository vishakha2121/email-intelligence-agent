import { VALIDATION_RULES } from './constants'

// Validate email format
export const isValidEmail = (email) => {
  if (!email) return false
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Validate password strength
export const isValidPassword = (password) => {
  if (!password) return false
  if (password.length < VALIDATION_RULES.PASSWORD_MIN_LENGTH) return false
  if (password.length > VALIDATION_RULES.PASSWORD_MAX_LENGTH) return false
  
  // Check for at least one number
  if (!/\d/.test(password)) return false
  
  // Check for at least one letter
  if (!/[a-zA-Z]/.test(password)) return false
  
  return true
}

// Get password strength score (0-4)
export const getPasswordStrength = (password) => {
  if (!password) return 0
  
  let score = 0
  
  // Length check
  if (password.length >= 8) score++
  if (password.length >= 12) score++
  
  // Contains number
  if (/\d/.test(password)) score++
  
  // Contains uppercase and lowercase
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++
  
  // Contains special character
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score++
  
  return Math.min(score, 4)
}

// Get password strength label
export const getPasswordStrengthLabel = (score) => {
  const labels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong']
  return labels[score] || 'Very Weak'
}

// Validate name
export const isValidName = (name) => {
  if (!name) return false
  const trimmed = name.trim()
  if (trimmed.length < VALIDATION_RULES.NAME_MIN_LENGTH) return false
  if (trimmed.length > VALIDATION_RULES.NAME_MAX_LENGTH) return false
  return true
}

// Validate subject
export const isValidSubject = (subject) => {
  if (!subject) return false
  return subject.length <= VALIDATION_RULES.SUBJECT_MAX_LENGTH
}

// Validate URL
export const isValidUrl = (url) => {
  if (!url) return false
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

// Validate phone number
export const isValidPhone = (phone) => {
  if (!phone) return false
  const phoneRegex = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,5}[-\s\.]?[0-9]{1,5}$/
  return phoneRegex.test(phone)
}

// Check if string is empty or only whitespace
export const isEmpty = (str) => {
  return !str || str.trim().length === 0
}

// Validate email length
export const isEmailLengthValid = (email) => {
  if (!email) return false
  return email.length <= VALIDATION_RULES.EMAIL_MAX_LENGTH
}

// Validate that value is not null or undefined
export const isPresent = (value) => {
  return value !== null && value !== undefined && value !== ''
}

// Validate number range
export const isInRange = (value, min, max) => {
  const num = Number(value)
  if (isNaN(num)) return false
  return num >= min && num <= max
}

// Validate form fields
export const validateForm = (fields, rules) => {
  const errors = {}
  
  for (const [fieldName, value] of Object.entries(fields)) {
    const fieldRules = rules[fieldName]
    if (!fieldRules) continue
    
    // Required check
    if (fieldRules.required && !value) {
      errors[fieldName] = `${fieldName} is required`
      continue
    }
    
    if (value) {
      // Min length check
      if (fieldRules.minLength && value.length < fieldRules.minLength) {
        errors[fieldName] = `${fieldName} must be at least ${fieldRules.minLength} characters`
      }
      
      // Max length check
      if (fieldRules.maxLength && value.length > fieldRules.maxLength) {
        errors[fieldName] = `${fieldName} must not exceed ${fieldRules.maxLength} characters`
      }
      
      // Pattern check
      if (fieldRules.pattern && !fieldRules.pattern.test(value)) {
        errors[fieldName] = fieldRules.message || `${fieldName} is invalid`
      }
      
      // Custom validator
      if (fieldRules.validator && !fieldRules.validator(value)) {
        errors[fieldName] = fieldRules.message || `${fieldName} is invalid`
      }
    }
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}

// Common validation rules
export const validationRules = {
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Please enter a valid email address',
    maxLength: VALIDATION_RULES.EMAIL_MAX_LENGTH
  },
  password: {
    required: true,
    minLength: VALIDATION_RULES.PASSWORD_MIN_LENGTH,
    maxLength: VALIDATION_RULES.PASSWORD_MAX_LENGTH,
    validator: isValidPassword,
    message: 'Password must be at least 6 characters and contain at least one number'
  },
  name: {
    required: true,
    minLength: VALIDATION_RULES.NAME_MIN_LENGTH,
    maxLength: VALIDATION_RULES.NAME_MAX_LENGTH,
    validator: isValidName,
    message: 'Please enter a valid name'
  },
  subject: {
    required: true,
    maxLength: VALIDATION_RULES.SUBJECT_MAX_LENGTH,
    message: 'Subject is too long'
  }
}