import React from 'react'

const PendingCount = ({ count, onView }) => {
  if (!count || count === 0) {
    return null
  }

  return (
    <div style={{
      background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
      borderRadius: '16px',
      padding: '16px 20px',
      marginBottom: '24px',
      border: '1px solid #fcd34d',
      cursor: 'pointer',
      transition: 'all 0.3s ease'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateX(5px)'
      e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateX(0)'
      e.currentTarget.style.boxShadow = 'none'
    }}
    onClick={onView}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '15px'
      }}>
        <div style={{
          width: '48px',
          height: '48px',
          background: '#f59e0b',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '24px'
        }}>
          ⚠️
        </div>
        <div style={{ flex: 1 }}>
          <p style={{
            fontSize: '14px',
            fontWeight: '600',
            margin: '0 0 4px 0',
            color: '#92400e'
          }}>
            {count} Draft{count > 1 ? 's' : ''} Waiting for Approval
          </p>
          <p style={{
            fontSize: '12px',
            margin: 0,
            color: '#b45309'
          }}>
            Please review and approve pending replies to continue the workflow
          </p>
        </div>
        <div style={{
          width: '32px',
          height: '32px',
          background: '#f59e0b20',
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '18px'
        }}>
          →
        </div>
      </div>

      {/* Progress bar */}
      <div style={{
        marginTop: '12px',
        height: '4px',
        background: '#fcd34d',
        borderRadius: '10px',
        overflow: 'hidden'
      }}>
        <div style={{
          width: `${Math.min((count / 10) * 100, 100)}%`,
          height: '100%',
          background: '#f59e0b',
          borderRadius: '10px',
          transition: 'width 0.5s ease'
        }}></div>
      </div>
    </div>
  )
}

export default PendingCount