import React from 'react'

const LoadingSpinner = ({ size = 'md', text = 'Loading...', fullPage = false }) => {
  const sizeStyles = {
    sm: { width: '30px', height: '30px', borderWidth: '3px' },
    md: { width: '45px', height: '45px', borderWidth: '4px' },
    lg: { width: '60px', height: '60px', borderWidth: '5px' }
  }

  const spinner = (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '15px'
    }}>
      <div
        style={{
          width: sizeStyles[size].width,
          height: sizeStyles[size].height,
          border: `${sizeStyles[size].borderWidth} solid #e5e7eb`,
          borderTopColor: '#667eea',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite'
        }}
      />
      {text && <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>{text}</p>}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )

  if (fullPage) {
    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(255,255,255,0.9)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999
      }}>
        {spinner}
      </div>
    )
  }

  return spinner
}

export default LoadingSpinner