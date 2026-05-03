import { useState, useEffect, useCallback } from 'react'
import authService from '../services/authService'

const useAuth = () => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Load user on mount
  useEffect(() => {
    const loadUser = () => {
      const currentUser = authService.getCurrentUser()
      if (currentUser) {
        setUser(currentUser)
        setIsAuthenticated(true)
      }
      setLoading(false)
    }
    loadUser()
  }, [])

  // Login function
  const login = useCallback(async (email, password) => {
    setLoading(true)
    setError(null)
    try {
      const response = await authService.login(email, password)
      setUser(response.user)
      setIsAuthenticated(true)
      return response
    } catch (err) {
      setError(err.message || 'Login failed')
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  // Register function
  const register = useCallback(async (userData) => {
    setLoading(true)
    setError(null)
    try {
      const response = await authService.register(userData)
      setUser(response.user)
      setIsAuthenticated(true)
      return response
    } catch (err) {
      setError(err.message || 'Registration failed')
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  // Logout function
  const logout = useCallback(() => {
    authService.logout()
    setUser(null)
    setIsAuthenticated(false)
    setError(null)
  }, [])

  // Update profile
  const updateProfile = useCallback(async (userData) => {
    setLoading(true)
    setError(null)
    try {
      const response = await authService.updateProfile(userData)
      setUser(response.user)
      return response
    } catch (err) {
      setError(err.message || 'Profile update failed')
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  // Change password
  const changePassword = useCallback(async (oldPassword, newPassword) => {
    setLoading(true)
    setError(null)
    try {
      const response = await authService.changePassword(oldPassword, newPassword)
      return response
    } catch (err) {
      setError(err.message || 'Password change failed')
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  // Verify token
  const verifyToken = useCallback(async () => {
    try {
      const response = await authService.verifyToken()
      return response
    } catch (err) {
      setError(err.message || 'Token verification failed')
      return null
    }
  }, [])

  return {
    user,
    loading,
    error,
    isAuthenticated,
    login,
    register,
    logout,
    updateProfile,
    changePassword,
    verifyToken
  }
}

export default useAuth