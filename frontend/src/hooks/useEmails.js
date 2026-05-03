import { useState, useEffect, useCallback } from 'react'
import emailService from '../services/emailService'

const useEmails = (initialFilters = {}) => {
  const [emails, setEmails] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [totalCount, setTotalCount] = useState(0)
  const [filters, setFilters] = useState(initialFilters)
  const [pagination, setPagination] = useState({ page: 1, limit: 10 })

  // Fetch emails with current filters and pagination
  const fetchEmails = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const params = {
        ...filters,
        page: pagination.page,
        limit: pagination.limit
      }
      const response = await emailService.getAllEmails(params)
      setEmails(response.data || response)
      setTotalCount(response.total || response.length || 0)
      return response
    } catch (err) {
      setError(err.message || 'Failed to fetch emails')
      console.error('Error fetching emails:', err)
      return []
    } finally {
      setLoading(false)
    }
  }, [filters, pagination])

  // Fetch unread emails from Gmail
  const fetchUnreadEmails = useCallback(async (maxResults = 10) => {
    setLoading(true)
    setError(null)
    try {
      const response = await emailService.fetchUnreadEmails(maxResults)
      await fetchEmails() // Refresh the list
      return response
    } catch (err) {
      setError(err.message || 'Failed to fetch unread emails')
      throw err
    } finally {
      setLoading(false)
    }
  }, [fetchEmails])

  // Get single email by ID
  const getEmail = useCallback(async (id) => {
    setError(null)
    try {
      const response = await emailService.getEmailById(id)
      return response
    } catch (err) {
      setError(err.message || 'Failed to fetch email')
      throw err
    }
  }, [])

  // Detect intent of an email
  const detectIntent = useCallback(async (emailData) => {
    try {
      const response = await emailService.detectIntent(emailData)
      return response
    } catch (err) {
      setError(err.message || 'Intent detection failed')
      throw err
    }
  }, [])

  // Mark email as read
  const markAsRead = useCallback(async (emailId) => {
    try {
      const response = await emailService.markAsRead(emailId)
      await fetchEmails() // Refresh list
      return response
    } catch (err) {
      setError(err.message || 'Failed to mark as read')
      throw err
    }
  }, [fetchEmails])

  // Delete email
  const deleteEmail = useCallback(async (emailId) => {
    try {
      const response = await emailService.deleteEmail(emailId)
      await fetchEmails() // Refresh list
      return response
    } catch (err) {
      setError(err.message || 'Failed to delete email')
      throw err
    }
  }, [fetchEmails])

  // Update filters
  const updateFilters = useCallback((newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }))
    setPagination(prev => ({ ...prev, page: 1 })) // Reset to first page
  }, [])

  // Reset all filters
  const resetFilters = useCallback(() => {
    setFilters(initialFilters)
    setPagination({ page: 1, limit: 10 })
  }, [initialFilters])

  // Change page
  const changePage = useCallback((page) => {
    setPagination(prev => ({ ...prev, page }))
  }, [])

  // Change limit
  const changeLimit = useCallback((limit) => {
    setPagination({ page: 1, limit })
  }, [])

  // Get email statistics
  const getStats = useCallback(async () => {
    try {
      const response = await emailService.getEmailStats()
      return response
    } catch (err) {
      setError(err.message || 'Failed to fetch stats')
      return null
    }
  }, [])

  // Initial fetch
  useEffect(() => {
    fetchEmails()
  }, [fetchEmails])

  return {
    emails,
    loading,
    error,
    totalCount,
    filters,
    pagination,
    fetchEmails,
    fetchUnreadEmails,
    getEmail,
    detectIntent,
    markAsRead,
    deleteEmail,
    updateFilters,
    resetFilters,
    changePage,
    changeLimit,
    getStats
  }
}

export default useEmails