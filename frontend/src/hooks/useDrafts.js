import { useState, useEffect, useCallback } from 'react'
import draftService from '../services/draftService'

const useDrafts = () => {
  const [drafts, setDrafts] = useState([])
  const [pendingDrafts, setPendingDrafts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [totalCount, setTotalCount] = useState(0)

  // Fetch all drafts
  const fetchAllDrafts = useCallback(async (params = {}) => {
    setLoading(true)
    setError(null)
    try {
      const response = await draftService.getAllDrafts(params)
      setDrafts(response.data || response)
      setTotalCount(response.total || response.length || 0)
      return response
    } catch (err) {
      setError(err.message || 'Failed to fetch drafts')
      console.error('Error fetching drafts:', err)
      return []
    } finally {
      setLoading(false)
    }
  }, [])

  // Fetch pending drafts only
  const fetchPendingDrafts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await draftService.getPendingDrafts()
      setPendingDrafts(response.data || response)
      return response
    } catch (err) {
      setError(err.message || 'Failed to fetch pending drafts')
      console.error('Error fetching pending drafts:', err)
      return []
    } finally {
      setLoading(false)
    }
  }, [])

  // Generate draft for an email
  const generateDraft = useCallback(async (emailId) => {
    setError(null)
    try {
      const response = await draftService.generateDraft(emailId)
      await fetchPendingDrafts() // Refresh pending list
      return response
    } catch (err) {
      setError(err.message || 'Failed to generate draft')
      throw err
    }
  }, [fetchPendingDrafts])

  // Get single draft by ID
  const getDraft = useCallback(async (draftId) => {
    setError(null)
    try {
      const response = await draftService.getDraftById(draftId)
      return response
    } catch (err) {
      setError(err.message || 'Failed to fetch draft')
      throw err
    }
  }, [])

  // Approve and send draft
  const approveDraft = useCallback(async (draftId, editedReply = null) => {
    setError(null)
    try {
      const response = await draftService.approveDraft(draftId, editedReply)
      await fetchPendingDrafts() // Refresh pending list
      await fetchAllDrafts() // Refresh all drafts
      return response
    } catch (err) {
      setError(err.message || 'Failed to approve draft')
      throw err
    }
  }, [fetchPendingDrafts, fetchAllDrafts])

  // Reject draft
  const rejectDraft = useCallback(async (draftId) => {
    setError(null)
    try {
      const response = await draftService.rejectDraft(draftId)
      await fetchPendingDrafts() // Refresh pending list
      await fetchAllDrafts() // Refresh all drafts
      return response
    } catch (err) {
      setError(err.message || 'Failed to reject draft')
      throw err
    }
  }, [fetchPendingDrafts, fetchAllDrafts])

  // Edit draft (save without sending)
  const editDraft = useCallback(async (draftId, editedReply) => {
    setError(null)
    try {
      const response = await draftService.editDraft(draftId, editedReply)
      await fetchPendingDrafts() // Refresh pending list
      return response
    } catch (err) {
      setError(err.message || 'Failed to edit draft')
      throw err
    }
  }, [fetchPendingDrafts])

  // Update draft content
  const updateDraft = useCallback(async (draftId, content) => {
    setError(null)
    try {
      const response = await draftService.updateDraft(draftId, content)
      await fetchPendingDrafts()
      return response
    } catch (err) {
      setError(err.message || 'Failed to update draft')
      throw err
    }
  }, [fetchPendingDrafts])

  // Delete draft
  const deleteDraft = useCallback(async (draftId) => {
    setError(null)
    try {
      const response = await draftService.deleteDraft(draftId)
      await fetchPendingDrafts()
      await fetchAllDrafts()
      return response
    } catch (err) {
      setError(err.message || 'Failed to delete draft')
      throw err
    }
  }, [fetchPendingDrafts, fetchAllDrafts])

  // Regenerate draft with different tone
  const regenerateDraft = useCallback(async (emailId, tone = 'professional') => {
    setError(null)
    try {
      const response = await draftService.regenerateDraft(emailId, tone)
      await fetchPendingDrafts()
      return response
    } catch (err) {
      setError(err.message || 'Failed to regenerate draft')
      throw err
    }
  }, [fetchPendingDrafts])

  // Get draft statistics
  const getStats = useCallback(async () => {
    try {
      const response = await draftService.getDraftStats()
      return response
    } catch (err) {
      setError(err.message || 'Failed to fetch draft stats')
      return null
    }
  }, [])

  // Initial fetch
  useEffect(() => {
    fetchPendingDrafts()
    fetchAllDrafts()
  }, [fetchPendingDrafts, fetchAllDrafts])

  return {
    drafts,
    pendingDrafts,
    loading,
    error,
    totalCount,
    fetchAllDrafts,
    fetchPendingDrafts,
    generateDraft,
    getDraft,
    approveDraft,
    rejectDraft,
    editDraft,
    updateDraft,
    deleteDraft,
    regenerateDraft,
    getStats
  }
}

export default useDrafts