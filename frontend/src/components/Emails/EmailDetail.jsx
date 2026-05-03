import React from 'react'

const EmailDetail = ({ email, onClose, onGenerateDraft }) => {
  if (!email) return null

  const getIntentBadge = (intent) => {
    const intents = {
      meeting_request: { label: 'Meeting Request', color: '#667eea', bg: '#667eea15' },
      question: { label: 'Question', color: '#3b82f6', bg: '#3b82f615' },
      task_assignment: { label: 'Task Assignment', color: '#f59e0b', bg: '#f59e0b15' },
      information_request: { label: 'Information Request', color: '#10b981', bg: '#10b98115' },
      spam: { label: 'Spam', color: '#ef4444', bg: '#ef444415' },
      other: { label: 'Other', color: '#6b7280', bg: '#6b728015' }
    }
    return intents[intent] || intents.other
  }

  const formatFullDate = (dateString) => {
    if (!dateString) return 'Unknown date'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const intent = getIntentBadge(email.intent)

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
      zIndex: 1000,
      padding: '20px'
    }} onClick={onClose}>
      
      <div style={{
        background: 'white',
        borderRadius: '20px',
        maxWidth: '700px',
        width: '100%',
        maxHeight: '90vh',
        overflow: 'auto',
        boxShadow: '0 25px 50px rgba(0,0,0,0.25)'
      }} onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div style={{
          padding: '20px',
          borderBottom: '1px solid #e5e7eb',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'sticky',
          top: 0,
          background: 'white',
          zIndex: 1
        }}>
          <h2 style={{ fontSize: '20px', fontWeight: '600', margin: 0 }}>Email Details</h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
              color: '#6b7280'
            }}
          >
            ✕
          </button>
        </div>
        
        {/* Content */}
        <div style={{ padding: '20px' }}>
          {/* Subject */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '12px', color: '#6b7280', display: 'block', marginBottom: '5px' }}>Subject</label>
            <p style={{ fontSize: '18px', fontWeight: '500', margin: 0, color: '#1f2937' }}>
              {email.subject || '(No Subject)'}
            </p>
          </div>
          
          {/* From & Date */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '15px',
            marginBottom: '20px',
            paddingBottom: '15px',
            borderBottom: '1px solid #e5e7eb'
          }}>
            <div>
              <label style={{ fontSize: '12px', color: '#6b7280', display: 'block', marginBottom: '5px' }}>From</label>
              <p style={{ fontSize: '14px', margin: 0, color: '#374151' }}>{email.from_email}</p>
            </div>
            <div>
              <label style={{ fontSize: '12px', color: '#6b7280', display: 'block', marginBottom: '5px' }}>Received</label>
              <p style={{ fontSize: '14px', margin: 0, color: '#374151' }}>{formatFullDate(email.received_at)}</p>
            </div>
          </div>
          
          {/* AI Analysis */}
          <div style={{
            marginBottom: '20px',
            padding: '15px',
            background: '#f9fafb',
            borderRadius: '12px'
          }}>
            <label style={{ fontSize: '12px', color: '#6b7280', display: 'block', marginBottom: '10px' }}>🤖 AI Analysis</label>
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{
                fontSize: '13px',
                padding: '6px 14px',
                borderRadius: '20px',
                background: intent.bg,
                color: intent.color
              }}>
                {intent.label}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  width: '100px',
                  height: '5px',
                  background: '#e5e7eb',
                  borderRadius: '10px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${(email.confidence_score || 0.5) * 100}%`,
                    height: '100%',
                    background: '#10b981',
                    borderRadius: '10px'
                  }}></div>
                </div>
                <span style={{ fontSize: '12px', color: '#6b7280' }}>
                  {Math.round((email.confidence_score || 0.5) * 100)}% confidence
                </span>
              </div>
            </div>
          </div>
          
          {/* Message Body */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '12px', color: '#6b7280', display: 'block', marginBottom: '10px' }}>Message</label>
            <div style={{
              background: '#f9fafb',
              borderRadius: '12px',
              padding: '16px',
              maxHeight: '300px',
              overflow: 'auto'
            }}>
              <p style={{
                fontSize: '14px',
                color: '#374151',
                lineHeight: '1.6',
                margin: 0,
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word'
              }}>
                {email.body_text || 'No content available'}
              </p>
            </div>
          </div>
          
          {/* Action Button */}
          <button
            onClick={() => onGenerateDraft && onGenerateDraft(email.id)}
            style={{
              width: '100%',
              padding: '14px',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
          >
            <span>✨</span>
            Generate AI Draft Reply
          </button>
        </div>
      </div>
    </div>
  )
}

export default EmailDetail