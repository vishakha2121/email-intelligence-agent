import React, { useState } from 'react'

const ErrorAlert = ({ message, title = 'Error', onClose, dismissible = true }) => {
  const [visible, setVisible] = useState(true)

  const handleClose = () => {
    setVisible(false)
    if (onClose) onClose()
  }

  if (!visible) return null

  return (
    <div style={{
      background: '#fef2f2',
      borderLeft: '4px solid #ef4444',
      borderRadius: '12px',
      padding: '16px',
      marginBottom: '20px',
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
    }}>
      <span style={{ fontSize: '20px' }}>⚠️</span>
      <div style={{ flex: 1 }}>
        <h4 style={{
          fontSize: '14px',
          fontWeight: '600',
          margin: '0 0 4px 0',
          color: '#991b1b'
        }}>
          {title}
        </h4>
        <p style={{
          fontSize: '13px',
          margin: 0,
          color: '#b91c1c'
        }}>
          {message}
        </p>
      </div>
      {dismissible && (
        <button
          onClick={handleClose}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '16px',
            cursor: 'pointer',
            color: '#991b1b',
            padding: '4px'
          }}
        >
          ✕
        </button>
      )}
    </div>
  )
}

export default ErrorAlert