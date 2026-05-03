import api, { setAuthToken, removeAuthToken } from './api'

// Auth Service - All authentication-related API calls
const authService = {
  // Login user
  login: async (email, password) => {
    try {
      // For demo purposes - replace with actual API call
      // const response = await api.post('/auth/login', { email, password })
      
      // Demo login simulation
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (email && password) {
            const token = 'demo-token-' + Date.now()
            const user = { email, name: email.split('@')[0] }
            
            localStorage.setItem('token', token)
            localStorage.setItem('user_email', email)
            localStorage.setItem('user_name', user.name)
            setAuthToken(token)
            
            resolve({ token, user })
          } else {
            reject(new Error('Invalid credentials'))
          }
        }, 500)
      })
    } catch (error) {
      console.error('Login error:', error)
      throw error
    }
  },

  // Register new user
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData)
      const { token, user } = response.data
      
      localStorage.setItem('token', token)
      localStorage.setItem('user_email', user.email)
      localStorage.setItem('user_name', user.name)
      setAuthToken(token)
      
      return response.data
    } catch (error) {
      console.error('Registration error:', error)
      throw error
    }
  },

  // Logout user
  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user_email')
    localStorage.removeItem('user_name')
    removeAuthToken()
  },

  // Get current user from localStorage
  getCurrentUser: () => {
    const token = localStorage.getItem('token')
    const email = localStorage.getItem('user_email')
    const name = localStorage.getItem('user_name')
    
    if (token && email) {
      return { email, name, token }
    }
    return null
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    const token = localStorage.getItem('token')
    return !!token
  },

  // Get auth token
  getToken: () => {
    return localStorage.getItem('token')
  },

  // Verify token with backend
  verifyToken: async () => {
    try {
      const response = await api.get('/auth/verify')
      return response.data
    } catch (error) {
      console.error('Token verification error:', error)
      return null
    }
  },

  // Change password
  changePassword: async (oldPassword, newPassword) => {
    try {
      const response = await api.post('/auth/change-password', {
        old_password: oldPassword,
        new_password: newPassword
      })
      return response.data
    } catch (error) {
      console.error('Password change error:', error)
      throw error
    }
  },

  // Forgot password - send reset email
  forgotPassword: async (email) => {
    try {
      const response = await api.post('/auth/forgot-password', { email })
      return response.data
    } catch (error) {
      console.error('Forgot password error:', error)
      throw error
    }
  },

  // Reset password with token
  resetPassword: async (token, newPassword) => {
    try {
      const response = await api.post('/auth/reset-password', {
        token,
        new_password: newPassword
      })
      return response.data
    } catch (error) {
      console.error('Reset password error:', error)
      throw error
    }
  },

  // Update user profile
  updateProfile: async (userData) => {
    try {
      const response = await api.put('/auth/profile', userData)
      const { user } = response.data
      
      localStorage.setItem('user_email', user.email)
      localStorage.setItem('user_name', user.name)
      
      return response.data
    } catch (error) {
      console.error('Profile update error:', error)
      throw error
    }
  },

  // Gmail OAuth login
  gmailLogin: () => {
    // Redirect to backend Gmail OAuth endpoint
    const backendUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'
    window.location.href = `${backendUrl}/auth/gmail/login`
  },

  // Handle Gmail OAuth callback
  handleGmailCallback: async (code) => {
    try {
      const response = await api.post('/auth/gmail/callback', { code })
      const { token, user } = response.data
      
      localStorage.setItem('token', token)
      localStorage.setItem('user_email', user.email)
      localStorage.setItem('user_name', user.name)
      setAuthToken(token)
      
      return { token, user }
    } catch (error) {
      console.error('Gmail callback error:', error)
      throw error
    }
  }
}

// Initialize auth token on app load
const token = localStorage.getItem('token')
if (token) {
  setAuthToken(token)
}

export default authService