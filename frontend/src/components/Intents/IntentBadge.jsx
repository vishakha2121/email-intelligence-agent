import React from 'react'

const IntentBadge = ({ intent, size = 'md', showLabel = true }) => {
  const intents = {
    meeting_request: {
      label: 'Meeting Request',
      icon: '📅',
      color: '#667eea',
      bg: '#667eea15',
      lightBg: '#f0f0ff'
    },
    question: {
      label: 'Question',
      icon: '❓',
      color: '#3b82f6',
      bg: '#3b82f615',
      lightBg: '#eff6ff'
    },
    task_assignment: {
      label: 'Task Assignment',
      icon: '📋',
      color: '#f59e0b',
      bg: '#f59e0b15',
      lightBg: '#fffbeb'
    },
    information_request: {
      label: 'Information Request',
      icon: '📄',
      color: '#10b981',
      bg: '#10b98115',
      lightBg: '#ecfdf5'
    },
    spam: {
      label: 'Spam',
      icon: '🚫',
      color: '#ef4444',
      bg: '#ef444415',
      lightBg: '#fef2f2'
    },
    other: {
      label: 'Other',
      icon: '📌',
      color: '#6b7280',
      bg: '#6b728015',
      lightBg: '#f3f4f6'
    }
  }

  const intentData = intents[intent] || intents.other
  
  const sizeStyles = {
    sm: { padding: '3px 8px', fontSize: '10px', gap: '3px' },
    md: { padding: '4px 12px', fontSize: '12px', gap: '5px' },
    lg: { padding: '6px 16px', fontSize: '14px', gap: '6px' }
  }

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: sizeStyles[size].gap,
        padding: sizeStyles[size].padding,
        background: intentData.bg,
        color: intentData.color,
        borderRadius: '20px',
        fontSize: sizeStyles[size].fontSize,
        fontWeight: '500',
        lineHeight: 1
      }}
    >
      <span style={{ fontSize: size === 'lg' ? '16px' : size === 'md' ? '14px' : '12px' }}>
        {intentData.icon}
      </span>
      {showLabel && intentData.label}
    </span>
  )
}

export default IntentBadge