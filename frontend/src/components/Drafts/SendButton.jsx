import React from 'react'

const SendButton = ({ onClick, loading, disabled, label = 'Send Reply' }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      style={{
        padding: '10px 24px',
        background: disabled || loading ? '#9ca3af' : 'linear-gradient(135deg, #10b981, #059669)',
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        fontSize: '14px',
        fontWeight: '500',
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        transition: 'all 0.3s ease',
        boxShadow: disabled || loading ? 'none' : '0 2px 8px rgba(16,185,129,0.3)'
      }}
      onMouseEnter={(e) => {
        if (!disabled && !loading) {
          e.currentTarget.style.transform = 'translateY(-2px)'
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {loading ? (
        <>
          <span>⏳</span>
          Sending...
        </>
      ) : (
        <>
          <span>📤</span>
          {label}
        </>
      )}
    </button>
  )
}

export default SendButton