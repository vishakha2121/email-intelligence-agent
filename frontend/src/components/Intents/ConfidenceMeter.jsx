import React from 'react'

const ConfidenceMeter = ({ confidence, showLabel = true, size = 'md' }) => {
  const percentage = Math.round((confidence || 0) * 100)
  
  const getColor = () => {
    if (percentage >= 80) return '#10b981'
    if (percentage >= 60) return '#f59e0b'
    if (percentage >= 40) return '#f97316'
    return '#ef4444'
  }
  
  const getLabel = () => {
    if (percentage >= 80) return 'High Confidence'
    if (percentage >= 60) return 'Medium Confidence'
    if (percentage >= 40) return 'Low Confidence'
    return 'Very Low Confidence'
  }

  const sizeStyles = {
    sm: { height: '4px', width: '60px', fontSize: '10px' },
    md: { height: '6px', width: '100px', fontSize: '11px' },
    lg: { height: '8px', width: '150px', fontSize: '12px' }
  }

  const color = getColor()

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <div
        style={{
          width: sizeStyles[size].width,
          height: sizeStyles[size].height,
          background: '#e5e7eb',
          borderRadius: '10px',
          overflow: 'hidden'
        }}
      >
        <div
          style={{
            width: `${percentage}%`,
            height: '100%',
            background: color,
            borderRadius: '10px',
            transition: 'width 0.5s ease'
          }}
        />
      </div>
      
      {showLabel && (
        <div style={{ display: 'flex', gap: '8px', alignItems: 'baseline' }}>
          <span
            style={{
              fontSize: sizeStyles[size].fontSize,
              fontWeight: '600',
              color: color
            }}
          >
            {percentage}%
          </span>
          <span
            style={{
              fontSize: sizeStyles[size].fontSize,
              color: '#6b7280'
            }}
          >
            {getLabel()}
          </span>
        </div>
      )}
      
      {!showLabel && (
        <span
          style={{
            fontSize: sizeStyles[size].fontSize,
            fontWeight: '500',
            color: color
          }}
        >
          {percentage}%
        </span>
      )}
    </div>
  )
}

export default ConfidenceMeter