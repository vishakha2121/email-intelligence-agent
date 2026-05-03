import React, { useEffect } from 'react'

const SuccessToast = ({ message, title = 'Success', onClose, duration = 3000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onClose) onClose()
    }, duration)

    return () => clearTimeout(timer)
  }, [duration, onClose])

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      background: 'white',
      borderRadius: '12px',
      padding: '16px',
      boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
      border: '1px solid #e5e7eb',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      minWidth: '280px',
      zIndex: 1000,
      animation: 'slideIn 0.3s ease-out'
    }}>
      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
      
      <div style={{
        width: '32px',
        height: '32px',
        background: '#10b98120',
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <span style={{ fontSize: '18px' }}>✅</span>
      </div>
      
      <div style={{ flex: 1 }}>
        <h4 style={{
          fontSize: '14px',
          fontWeight: '600',
          margin: '0 0 4px 0',
          color: '#1f2937'
        }}>
          {title}
        </h4>
        <p style={{
          fontSize: '12px',
          margin: 0,
          color: '#6b7280'
        }}>
          {message}
        </p>
      </div>
      
      <button
        onClick={onClose}
        style={{
          background: 'none',
          border: 'none',
          fontSize: '14px',
          cursor: 'pointer',
          color: '#9ca3af',
          padding: '4px'
        }}
      >
        ✕
      </button>
    </div>
  )
}

export default SuccessToast