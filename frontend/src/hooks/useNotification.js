import { useState, useCallback, useRef } from 'react'

const useNotification = () => {
  const [notifications, setNotifications] = useState([])
  const [toast, setToast] = useState(null)
  const timeoutRef = useRef(null)

  // Show success message
  const showSuccess = useCallback((message, duration = 3000) => {
    const id = Date.now()
    const newNotification = {
      id,
      type: 'success',
      message,
      title: 'Success',
      icon: '✅'
    }
    
    setNotifications(prev => [...prev, newNotification])
    setToast(newNotification)
    
    // Auto remove after duration
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      setToast(null)
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, duration)
    
    return id
  }, [])

  // Show error message
  const showError = useCallback((message, duration = 4000) => {
    const id = Date.now()
    const newNotification = {
      id,
      type: 'error',
      message,
      title: 'Error',
      icon: '❌'
    }
    
    setNotifications(prev => [...prev, newNotification])
    setToast(newNotification)
    
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      setToast(null)
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, duration)
    
    return id
  }, [])

  // Show info message
  const showInfo = useCallback((message, duration = 3000) => {
    const id = Date.now()
    const newNotification = {
      id,
      type: 'info',
      message,
      title: 'Info',
      icon: 'ℹ️'
    }
    
    setNotifications(prev => [...prev, newNotification])
    setToast(newNotification)
    
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      setToast(null)
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, duration)
    
    return id
  }, [])

  // Show warning message
  const showWarning = useCallback((message, duration = 3500) => {
    const id = Date.now()
    const newNotification = {
      id,
      type: 'warning',
      message,
      title: 'Warning',
      icon: '⚠️'
    }
    
    setNotifications(prev => [...prev, newNotification])
    setToast(newNotification)
    
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      setToast(null)
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, duration)
    
    return id
  }, [])

  // Show loading message
  const showLoading = useCallback((message = 'Loading...') => {
    const id = Date.now()
    const newNotification = {
      id,
      type: 'loading',
      message,
      title: 'Loading',
      icon: '⏳'
    }
    
    setNotifications(prev => [...prev, newNotification])
    setToast(newNotification)
    
    return id
  }, [])

  // Hide specific notification
  const hideNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
    if (toast?.id === id) {
      setToast(null)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [toast])

  // Hide all notifications
  const hideAllNotifications = useCallback(() => {
    setNotifications([])
    setToast(null)
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
  }, [])

  // Clear current toast
  const clearToast = useCallback(() => {
    setToast(null)
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
  }, [])

  // Show API error response
  const showApiError = useCallback((error, fallbackMessage = 'Something went wrong') => {
    const message = error?.response?.data?.message || error?.message || fallbackMessage
    showError(message)
    return message
  }, [showError])

  // Confirm dialog helper
  const confirm = useCallback((message, onConfirm, onCancel) => {
    const result = window.confirm(message)
    if (result && onConfirm) {
      onConfirm()
    } else if (!result && onCancel) {
      onCancel()
    }
    return result
  }, [])

  return {
    notifications,
    toast,
    showSuccess,
    showError,
    showInfo,
    showWarning,
    showLoading,
    hideNotification,
    hideAllNotifications,
    clearToast,
    showApiError,
    confirm
  }
}

export default useNotification