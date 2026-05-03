import api from './api'

// Draft Service - All draft-related API calls
const draftService = {
  // Generate draft for an email
  generateDraft: async (emailId) => {
    try {
      const response = await api.post(`/drafts/generate/${emailId}`)
      return response.data
    } catch (error) {
      console.error(`Error generating draft for email ${emailId}:`, error)
      throw error
    }
  },

  // Get all pending drafts
  getPendingDrafts: async () => {
    try {
      const response = await api.get('/drafts/pending')
      return response.data
    } catch (error) {
      console.error('Error fetching pending drafts:', error)
      throw error
    }
  },

  // Get single draft by ID
  getDraftById: async (draftId) => {
    try {
      const response = await api.get(`/drafts/${draftId}`)
      return response.data
    } catch (error) {
      console.error(`Error fetching draft ${draftId}:`, error)
      throw error
    }
  },

  // Get all drafts (with filters)
  getAllDrafts: async (params = {}) => {
    try {
      const response = await api.get('/drafts/', { params })
      return response.data
    } catch (error) {
      console.error('Error fetching drafts:', error)
      throw error
    }
  },

  // Update draft content
  updateDraft: async (draftId, content) => {
    try {
      const response = await api.put(`/drafts/${draftId}`, { content })
      return response.data
    } catch (error) {
      console.error(`Error updating draft ${draftId}:`, error)
      throw error
    }
  },

  // Delete draft
  deleteDraft: async (draftId) => {
    try {
      const response = await api.delete(`/drafts/${draftId}`)
      return response.data
    } catch (error) {
      console.error(`Error deleting draft ${draftId}:`, error)
      throw error
    }
  },

  // Approve draft and send email
  approveDraft: async (draftId, editedReply = null) => {
    try {
      const response = await api.post('/approvals/process', {
        draft_id: draftId,
        action: 'approve',
        edited_reply: editedReply
      })
      return response.data
    } catch (error) {
      console.error(`Error approving draft ${draftId}:`, error)
      throw error
    }
  },

  // Reject draft
  rejectDraft: async (draftId) => {
    try {
      const response = await api.post('/approvals/process', {
        draft_id: draftId,
        action: 'reject'
      })
      return response.data
    } catch (error) {
      console.error(`Error rejecting draft ${draftId}:`, error)
      throw error
    }
  },

  // Edit and save draft (without sending)
  editDraft: async (draftId, editedReply) => {
    try {
      const response = await api.post('/approvals/process', {
        draft_id: draftId,
        action: 'edit',
        edited_reply: editedReply
      })
      return response.data
    } catch (error) {
      console.error(`Error editing draft ${draftId}:`, error)
      throw error
    }
  },

  // Regenerate draft with different tone
  regenerateDraft: async (emailId, tone = 'professional') => {
    try {
      const response = await api.post(`/drafts/regenerate/${emailId}`, { tone })
      return response.data
    } catch (error) {
      console.error(`Error regenerating draft for email ${emailId}:`, error)
      throw error
    }
  },

  // Get draft statistics
  getDraftStats: async () => {
    try {
      const response = await api.get('/drafts/stats')
      return response.data
    } catch (error) {
      console.error('Error fetching draft stats:', error)
      throw error
    }
  }
}

export default draftService