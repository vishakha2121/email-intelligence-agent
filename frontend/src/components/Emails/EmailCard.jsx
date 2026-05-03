import React, { useState } from 'react'

const EmailCard = ({ email, onRefresh, onGenerateDraft }) => {
  const [expanded, setExpanded] = useState(false)
  const [generating, setGenerating] = useState(false)

  const getIntentBadge = (intent) => {
    const intents = {
      meeting_request: { label: 'Meeting', color: '#667eea', bg: '#667eea15' },
      question: { label: 'Question', color: '#3b82f6', bg: '#3b82f615' },
      task_assignment: { label: 'Task', color: '#f59e0b', bg: '#f59e0b15' },
      information_request: { label: 'Info Request', color: '#10b981', bg: '#10b98115' },
      spam: { label: 'Spam', color: '#ef4444', bg: '#ef444415' },
      other: { label: 'Other', color: '#6b7280', bg: '#6b728015' }
    }
    return intents[intent] || intents.other
  }

  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.8) return '#10b981'
    if (confidence >= 0.6) return '#f59e0b'
    return '#ef4444'
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown date'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    })
  }

  const intent = getIntentBadge(email.intent)

  const handleGenerateDraft = () => {
    setGenerating(true)
    if (onGenerateDraft) {
      onGenerateDraft(email.id)
    }
    setTimeout(() => setGenerating(false), 1000)
  }

  return (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: '20px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
      border: '1px solid #e5e7eb',
      transition: 'all 0.3s ease'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'
      e.currentTarget.style.transform = 'translateY(-2px)'
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)'
      e.currentTarget.style.transform = 'translateY(0)'
    }}>
      
      {/* Header Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ flex: 1, cursor: 'pointer' }} onClick={() => setExpanded(!expanded)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
            <h3 style={{
              fontSize: '16px',
              fontWeight: '600',
              margin: 0,
              color: '#1f2937'
            }}>
              {email.subject || '(No Subject)'}
            </h3>
            <span style={{ fontSize: '14px', color: '#9ca3af' }}>
              {expanded ? '▲' : '▼'}
            </span>
          </div>
          
          <div style={{ display: 'flex', gap: '15px', fontSize: '13px', color: '#6b7280', marginBottom: '10px', flexWrap: 'wrap' }}>
            <span>📧 From: {email.from_email}</span>
            <span>📅 {formatDate(email.received_at)}</span>
          </div>
          
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{
              fontSize: '11px',
              padding: '4px 10px',
              borderRadius: '20px',
              background: intent.bg,
              color: intent.color
            }}>
              {intent.label}
            </span>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: '60px',
                height: '4px',
                background: '#e5e7eb',
                borderRadius: '10px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${(email.confidence_score || 0.5) * 100}%`,
                  height: '100%',
                  background: getConfidenceColor(email.confidence_score || 0.5),
                  borderRadius: '10px'
                }}></div>
              </div>
              <span style={{ fontSize: '11px', color: '#6b7280' }}>
                {Math.round((email.confidence_score || 0.5) * 100)}% confidence
              </span>
            </div>
          </div>
        </div>
        
        <button
          onClick={handleGenerateDraft}
          disabled={generating}
          style={{
            padding: '8px 16px',
            background: generating ? '#9ca3af' : 'linear-gradient(135deg, #667eea, #764ba2)',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontSize: '13px',
            fontWeight: '500',
            cursor: generating ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'all 0.3s'
          }}
        >
          <span>✨</span>
          {generating ? 'Generating...' : 'Generate Draft'}
        </button>
      </div>
      
      {/* Expanded Body Section */}
      {expanded && (
        <div style={{
          marginTop: '16px',
          paddingTop: '16px',
          borderTop: '1px solid #e5e7eb'
        }}>
          <div style={{
            background: '#f9fafb',
            borderRadius: '12px',
            padding: '16px'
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
      )}
    </div>
  )
}

export default EmailCard