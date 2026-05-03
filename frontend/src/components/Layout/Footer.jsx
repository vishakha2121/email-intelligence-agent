import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer style={{
      position: 'fixed',
      bottom: 0,
      right: 0,
      left: '260px',
      height: '50px',
      background: 'white',
      borderTop: '1px solid #e5e7eb',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '20px',
      fontSize: '12px',
      color: '#6b7280',
      zIndex: 10
    }}>
      <span>📧 Email Intelligence Agent</span>
      <span>•</span>
      <span>🤖 Powered by Gemini AI</span>
      <span>•</span>
      <span>© {currentYear} All Rights Reserved</span>
    </footer>
  )
}

export default Footer