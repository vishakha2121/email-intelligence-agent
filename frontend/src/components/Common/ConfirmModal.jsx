import React from 'react'

const ConfirmModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = 'Confirm Action', 
  message = 'Are you sure you want to proceed?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'warning' // 'warning', 'danger', 'info'
}) => {
  if (!isOpen) return null

  const getTypeStyles = () => {
    const styles = {
      warning: { icon: '⚠️', color: '#f59e0b', bg: '#fef3c7' },
      danger: { icon: '🔴', color: '#ef4444', bg: '#fef2f2' },
      info: { icon: 'ℹ️', color: '#3b82f6', bg: '#eff6ff' }
    }
    return styles[type] || styles.warning
  }

  const typeStyle = getTypeStyles()

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000,
      padding: '20px'
    }} onClick={onClose}>
      
      <div style={{
        background: 'white',
        borderRadius: '20px',
        maxWidth: '450px',
        width: '100%',
        overflow: 'hidden',
        animation: 'modalFadeIn 0.2s ease-out'
      }} onClick={(e) => e.stopPropagation()}>
        <style>{`
          @keyframes modalFadeIn {
            from {
              opacity: 0;
              transform: scale(0.95);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }
        `}</style>
        
        {/* Header */}
        <div style={{
          padding: '20px',
          background: typeStyle.bg,
          borderBottom: '1px solid #e5e7eb',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <span style={{ fontSize: '28px' }}>{typeStyle.icon}</span>
          <h3 style={{
            fontSize: '18px',
            fontWeight: '600',
            margin: 0,
            color: '#1f2937'
          }}>
            {title}
          </h3>
        </div>
        
        {/* Body */}
        <div style={{ padding: '24px' }}>
          <p style={{
            fontSize: '14px',
            color: '#4b5563',
            lineHeight: '1.5',
            margin: 0
          }}>
            {message}
          </p>
        </div>
        
        {/* Footer */}
        <div style={{
          padding: '16px 20px',
          borderTop: '1px solid #e5e7eb',
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '12px'
        }}>
          <button
            onClick={onClose}
            style={{
              padding: '8px 20px',
              background: '#f3f4f6',
              color: '#374151',
              border: 'none',
              borderRadius: '10px',
              fontSize: '14px',
              cursor: 'pointer'
            }}
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            style={{
              padding: '8px 20px',
              background: type === 'danger' ? '#ef4444' : 'linear-gradient(135deg, #667eea, #764ba2)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer'
            }}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal