// Intent Types
export const INTENT_TYPES = {
  MEETING_REQUEST: 'meeting_request',
  QUESTION: 'question',
  TASK_ASSIGNMENT: 'task_assignment',
  INFORMATION_REQUEST: 'information_request',
  SPAM: 'spam',
  OTHER: 'other'
}

// Intent Labels and Configurations
export const INTENT_CONFIG = {
  [INTENT_TYPES.MEETING_REQUEST]: {
    label: 'Meeting Request',
    icon: '📅',
    color: '#667eea',
    lightBg: '#667eea15',
    description: 'Asking to schedule a meeting or call'
  },
  [INTENT_TYPES.QUESTION]: {
    label: 'Question',
    icon: '❓',
    color: '#3b82f6',
    lightBg: '#3b82f615',
    description: 'Asking for information or clarification'
  },
  [INTENT_TYPES.TASK_ASSIGNMENT]: {
    label: 'Task Assignment',
    icon: '📋',
    color: '#f59e0b',
    lightBg: '#f59e0b15',
    description: 'Assigning a task or action item'
  },
  [INTENT_TYPES.INFORMATION_REQUEST]: {
    label: 'Information Request',
    icon: '📄',
    color: '#10b981',
    lightBg: '#10b98115',
    description: 'Requesting data or documents'
  },
  [INTENT_TYPES.SPAM]: {
    label: 'Spam',
    icon: '🚫',
    color: '#ef4444',
    lightBg: '#ef444415',
    description: 'Promotional, phishing, or unwanted email'
  },
  [INTENT_TYPES.OTHER]: {
    label: 'Other',
    icon: '📌',
    color: '#6b7280',
    lightBg: '#6b728015',
    description: 'Other types of emails'
  }
}

// Draft Status
export const DRAFT_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  SENT: 'sent'
}

// Draft Status Config
export const DRAFT_STATUS_CONFIG = {
  [DRAFT_STATUS.PENDING]: {
    label: 'Pending',
    color: '#f59e0b',
    bg: '#fef3c7',
    icon: '⏳'
  },
  [DRAFT_STATUS.APPROVED]: {
    label: 'Approved',
    color: '#10b981',
    bg: '#d1fae5',
    icon: '✅'
  },
  [DRAFT_STATUS.REJECTED]: {
    label: 'Rejected',
    color: '#ef4444',
    bg: '#fee2e2',
    icon: '❌'
  },
  [DRAFT_STATUS.SENT]: {
    label: 'Sent',
    color: '#3b82f6',
    bg: '#dbeafe',
    icon: '📤'
  }
}

// Email Status
export const EMAIL_STATUS = {
  NEW: 'new',
  PROCESSED: 'processed',
  IGNORED: 'ignored'
}

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  LOGOUT: '/auth/logout',
  VERIFY_TOKEN: '/auth/verify',
  CHANGE_PASSWORD: '/auth/change-password',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
  UPDATE_PROFILE: '/auth/profile',
  GMAIL_LOGIN: '/auth/gmail/login',
  GMAIL_CALLBACK: '/auth/gmail/callback',
  
  // Emails
  GET_EMAILS: '/emails',
  GET_EMAIL: (id) => `/emails/${id}`,
  FETCH_UNREAD: '/emails/unread',
  MARK_READ: (id) => `/emails/${id}/read`,
  DELETE_EMAIL: (id) => `/emails/${id}`,
  EMAIL_STATS: '/emails/stats',
  
  // Intents
  DETECT_INTENT: '/intents/detect',
  
  // Drafts
  GET_DRAFTS: '/drafts',
  GET_PENDING_DRAFTS: '/drafts/pending',
  GET_DRAFT: (id) => `/drafts/${id}`,
  GENERATE_DRAFT: (emailId) => `/drafts/generate/${emailId}`,
  REGENERATE_DRAFT: (emailId) => `/drafts/regenerate/${emailId}`,
  UPDATE_DRAFT: (id) => `/drafts/${id}`,
  DELETE_DRAFT: (id) => `/drafts/${id}`,
  DRAFT_STATS: '/drafts/stats',
  
  // Approvals
  PROCESS_APPROVAL: '/approvals/process',
  APPROVAL_HISTORY: '/approvals/history'
}

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500
}

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Unable to connect to server. Please check your internet connection.',
  UNAUTHORIZED: 'Session expired. Please login again.',
  FORBIDDEN: 'You do not have permission to access this resource.',
  NOT_FOUND: 'Requested resource not found.',
  SERVER_ERROR: 'Something went wrong on the server. Please try again later.',
  DEFAULT: 'An unexpected error occurred. Please try again.'
}

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Login successful! Welcome back.',
  LOGOUT_SUCCESS: 'Logged out successfully.',
  REGISTER_SUCCESS: 'Registration successful! Please check your email to verify your account.',
  PASSWORD_CHANGE_SUCCESS: 'Password changed successfully.',
  PROFILE_UPDATE_SUCCESS: 'Profile updated successfully.',
  EMAIL_FETCH_SUCCESS: 'Emails fetched successfully.',
  DRAFT_GENERATED: 'Draft generated successfully.',
  DRAFT_APPROVED: 'Draft approved and email sent.',
  DRAFT_REJECTED: 'Draft rejected.',
  SETTINGS_SAVED: 'Settings saved successfully.'
}

// Validation Rules
export const VALIDATION_RULES = {
  EMAIL_MAX_LENGTH: 255,
  PASSWORD_MIN_LENGTH: 6,
  PASSWORD_MAX_LENGTH: 100,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 100,
  SUBJECT_MAX_LENGTH: 500
}

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  LIMIT_OPTIONS: [5, 10, 25, 50, 100]
}

// Date Formats
export const DATE_FORMATS = {
  FULL: 'PPPP p',
  DATE_ONLY: 'PPP',
  TIME_ONLY: 'p',
  RELATIVE: 'relative',
  SHORT: 'MMM dd, yyyy',
  WITH_TIME: 'MMM dd, yyyy h:mm a'
}

// Local Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER_EMAIL: 'user_email',
  USER_NAME: 'user_name',
  THEME: 'theme',
  PRIMARY_COLOR: 'primaryColor',
  FONT_SIZE: 'fontSize',
  SETTINGS: 'app_settings'
}