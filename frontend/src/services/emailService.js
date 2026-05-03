import api from './api'

// Email Service - All email-related API calls
const emailService = {
  // Get all emails with pagination and filters
  getAllEmails: async (params = {}) => {
    try {
      const response = await api.get('/emails/', { params })
      return response.data
    } catch (error) {
      console.error('Error fetching emails:', error)
      throw error
    }
  },

  // Get single email by ID
  getEmailById: async (id) => {
    try {
      const response = await api.get(`/emails/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error fetching email ${id}:`, error)
      throw error
    }
  },

  // Fetch unread emails from Gmail
  fetchUnreadEmails: async (maxResults = 10) => {
    try {
      const response = await api.get('/emails/unread', { params: { max_results: maxResults } })
      return response.data
    } catch (error) {
      console.error('Error fetching unread emails:', error)
      throw error
    }
  },

  // Detect intent of an email
  detectIntent: async (emailData) => {
    try {
      const response = await api.post('/intents/detect', {
        email_subject: emailData.subject,
        email_body: emailData.body,
        from_email: emailData.from_email
      })
      return response.data
    } catch (error) {
      console.error('Error detecting intent:', error)
      throw error
    }
  },

  // Mark email as read
  markAsRead: async (emailId) => {
    try {
      const response = await api.put(`/emails/${emailId}/read`)
      return response.data
    } catch (error) {
      console.error(`Error marking email ${emailId} as read:`, error)
      throw error
    }
  },

  // Delete email
  deleteEmail: async (emailId) => {
    try {
      const response = await api.delete(`/emails/${emailId}`)
      return response.data
    } catch (error) {
      console.error(`Error deleting email ${emailId}:`, error)
      throw error
    }
  },

  // Get emails by intent
  getEmailsByIntent: async (intent) => {
    try {
      const response = await api.get('/emails/', { params: { intent } })
      return response.data
    } catch (error) {
      console.error(`Error fetching emails with intent ${intent}:`, error)
      throw error
    }
  },

  // Get emails by status
  getEmailsByStatus: async (status) => {
    try {
      const response = await api.get('/emails/', { params: { status } })
      return response.data
    } catch (error) {
      console.error(`Error fetching emails with status ${status}:`, error)
      throw error
    }
  },

  // Get email statistics
  getEmailStats: async () => {
    try {
      const response = await api.get('/emails/stats')
      return response.data
    } catch (error) {
      console.error('Error fetching email stats:', error)
      throw error
    }
  }
}

export default emailService