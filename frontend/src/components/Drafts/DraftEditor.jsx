import React from 'react'

const DraftEditor = ({ content, onChange, onSave, onCancel }) => {
  return (
    <div style={{ marginTop: '10px' }}>
      <textarea
        value={content}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: '100%',
          minHeight: '200px',
          padding: '14px',
          border: '1px solid #e5e7eb',
          borderRadius: '12px',
          fontSize: '14px',
          fontFamily: 'monospace',
          lineHeight: '1.6',
          resize: 'vertical',
          outline: 'none',
          transition: 'all 0.2s'
        }}
        onFocus={(e) => {
          e.target.style.borderColor = '#667eea'
          e.target.style.boxShadow = '0 0 0 3px #667eea20'
        }}
        onBlur={(e) => {
          e.target.style.borderColor = '#e5e7eb'
          e.target.style.boxShadow = 'none'
        }}
        placeholder="Edit your draft reply here..."
      />
      
      <div style={{
        display: 'flex',
        gap: '10px',
        justifyContent: 'flex-end',
        marginTop: '12px'
      }}>
        <button
          onClick={onCancel}
          style={{
            padding: '8px 20px',
            background: '#f3f4f6',
            color: '#374151',
            border: 'none',
            borderRadius: '10px',
            fontSize: '13px',
            cursor: 'pointer'
          }}
        >
          Cancel
        </button>
        <button
          onClick={onSave}
          style={{
            padding: '8px 20px',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontSize: '13px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <span>💾</span> Save Changes
        </button>
      </div>
    </div>
  )
}

export default DraftEditor