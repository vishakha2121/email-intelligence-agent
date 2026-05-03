import { format, formatDistanceToNow, formatRelative } from 'date-fns'
import { DATE_FORMATS } from './constants'

// Format date with specified format
export const formatDate = (date, formatStr = DATE_FORMATS.SHORT) => {
  if (!date) return 'N/A'
  try {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    if (isNaN(dateObj.getTime())) return 'Invalid date'
    return format(dateObj, formatStr)
  } catch (error) {
    console.error('Date formatting error:', error)
    return 'Invalid date'
  }
}

// Format relative time (e.g., "2 hours ago")
export const formatRelativeTime = (date) => {
  if (!date) return 'N/A'
  try {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    if (isNaN(dateObj.getTime())) return 'Invalid date'
    return formatDistanceToNow(dateObj, { addSuffix: true })
  } catch (error) {
    console.error('Relative time formatting error:', error)
    return 'Invalid date'
  }
}

// Format relative date (e.g., "yesterday at 2:30 PM")
export const formatRelativeDate = (date) => {
  if (!date) return 'N/A'
  try {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    if (isNaN(dateObj.getTime())) return 'Invalid date'
    return formatRelative(dateObj, new Date())
  } catch (error) {
    console.error('Relative date formatting error:', error)
    return 'Invalid date'
  }
}

// Format email (truncate long emails)
export const formatEmail = (email, maxLength = 30) => {
  if (!email) return 'Unknown'
  if (email.length <= maxLength) return email
  return email.substring(0, maxLength - 3) + '...'
}

// Format name (capitalize first letter)
export const formatName = (name) => {
  if (!name) return 'User'
  return name
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ')
}

// Truncate text
export const truncateText = (text, maxLength = 100) => {
  if (!text) return ''
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength).trim() + '...'
}

// Format number with commas
export const formatNumber = (num) => {
  if (num === null || num === undefined) return '0'
  return num.toLocaleString('en-US')
}

// Format percentage
export const formatPercentage = (value, decimals = 0) => {
  if (value === null || value === undefined) return '0%'
  const percentage = typeof value === 'number' ? value : parseFloat(value)
  if (isNaN(percentage)) return '0%'
  return `${percentage.toFixed(decimals)}%`
}

// Format confidence score
export const formatConfidence = (score) => {
  if (score === null || score === undefined) return 'N/A'
  const percentage = Math.round(score * 100)
  return `${percentage}%`
}

// Get confidence level text and color
export const getConfidenceLevel = (score) => {
  const percentage = Math.round(score * 100)
  if (percentage >= 80) return { text: 'High', color: '#10b981' }
  if (percentage >= 60) return { text: 'Medium', color: '#f59e0b' }
  if (percentage >= 40) return { text: 'Low', color: '#f97316' }
  return { text: 'Very Low', color: '#ef4444' }
}

// Format file size
export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

// Format phone number
export const formatPhoneNumber = (phone) => {
  if (!phone) return ''
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`
  }
  if (cleaned.length === 11) {
    return `+${cleaned.slice(0, 1)} (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`
  }
  return phone
}

// Extract domain from email
export const extractDomain = (email) => {
  if (!email) return ''
  const match = email.match(/@(.+)/)
  return match ? match[1] : ''
}

// Capitalize first letter of each word
export const capitalizeWords = (str) => {
  if (!str) return ''
  return str
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ')
}

// Convert to slug (URL friendly)
export const toSlug = (str) => {
  if (!str) return ''
  return str
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .replace(/\s+/g, '-')
}

// Format duration in seconds to readable string
export const formatDuration = (seconds) => {
  if (seconds < 60) return `${seconds} seconds`
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''}`
  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60
  if (remainingMinutes === 0) return `${hours} hour${hours > 1 ? 's' : ''}`
  return `${hours} hour${hours > 1 ? 's' : ''} ${remainingMinutes} minute${remainingMinutes > 1 ? 's' : ''}`
}