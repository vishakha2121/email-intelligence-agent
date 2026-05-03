import React, { createContext, useState, useEffect, useContext, useCallback } from 'react'

// Create Context
const ThemeContext = createContext(null)

// Custom hook to use theme context
export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}

// Theme Provider Component
export const ThemeProvider = ({ children }) => {
  // Check if dark mode was previously saved
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      return savedTheme === 'dark'
    }
    // Check system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  const [primaryColor, setPrimaryColor] = useState(() => {
    return localStorage.getItem('primaryColor') || '#667eea'
  })

  const [fontSize, setFontSize] = useState(() => {
    return localStorage.getItem('fontSize') || 'medium'
  })

  // Apply theme to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [darkMode])

  // Apply primary color
  useEffect(() => {
    localStorage.setItem('primaryColor', primaryColor)
    document.documentElement.style.setProperty('--primary-color', primaryColor)
  }, [primaryColor])

  // Apply font size
  useEffect(() => {
    localStorage.setItem('fontSize', fontSize)
    const sizes = {
      small: '14px',
      medium: '16px',
      large: '18px'
    }
    document.documentElement.style.fontSize = sizes[fontSize] || '16px'
  }, [fontSize])

  // Toggle dark mode
  const toggleDarkMode = useCallback(() => {
    setDarkMode(prev => !prev)
  }, [])

  // Enable dark mode
  const enableDarkMode = useCallback(() => {
    setDarkMode(true)
  }, [])

  // Disable dark mode
  const disableDarkMode = useCallback(() => {
    setDarkMode(false)
  }, [])

  // Set primary color
  const setPrimary = useCallback((color) => {
    setPrimaryColor(color)
  }, [])

  // Set font size
  const setFont = useCallback((size) => {
    if (['small', 'medium', 'large'].includes(size)) {
      setFontSize(size)
    }
  }, [])

  const value = {
    darkMode,
    primaryColor,
    fontSize,
    toggleDarkMode,
    enableDarkMode,
    disableDarkMode,
    setPrimaryColor: setPrimary,
    setFontSize: setFont
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

export default ThemeContext