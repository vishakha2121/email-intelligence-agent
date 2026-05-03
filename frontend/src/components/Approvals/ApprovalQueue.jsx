import React from 'react'

const ApprovalQueue = ({ drafts, loading, onApprove, onReject, onViewDetails }) => {
  const getIntentLabel = (intent) => {
    const intents = {
      meeting_request: 'Meeting Request',
      question: 'Question',
      task_assignment: 'Task Assignment',
      information_request: 'Information Request',
      spam: 'Spam',
      other: 'Other'
    }
    return intents[intent] || 'Other'
  }

  const getIntentColor = (intent) => {
    const colors = {
      meeting_request: { bg: '#667eea15', color: '#667eea' },
      question: { bg: '#3b82f615', color: '#3b82f6' },
      task_assignment: { bg: '#f59e0b15', color: '#f59e0b' },
      information_request: { bg: '#10b98115', color: '#10b981' },
      spam: { bg: '#ef444415', color: '#ef4444' },
      other: { bg: '#6b728015', color: '#6b7280' }
    }
    return colors[intent] || colors.other
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'Recently'
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now - date
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins} min ago`
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`
  }

  if (loading) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '60px',
        background: 'white',
        borderRadius: '16px',
        border: '1px solid #e5e7eb'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          border: '3px solid #e5e7eb',
          borderTopColor: '#667eea',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          margin: '0 auto 15px auto'
        }}></div>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
        <p style={{ color: '#6b7280' }}>Loading approval queue...</p>
      </div>
    )
  }

  if (!drafts || drafts.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '60px',
        background: 'white',
        borderRadius: '16px',
        border: '1px solid #e5e7eb'
      }}>
        <span style={{ fontSize: '48px', display: 'block', marginBottom: '10px' }}>✅</span>
        <p style={{ color: '#6b7280', margin: 0, fontSize: '16px' }}>No pending approvals</p>
        <p style={{ fontSize: '13px', color: '#9ca3af', marginTop: '8px' }}>
          All caught up! Generated drafts will appear here.
        </p>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '5px'
      }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: '#1f2937' }}>
          Approval Queue ({drafts.length})
        </h3>
      </div>
      
      {drafts.map((draft) => {
        const intentColor = getIntentColor(draft.intent_used || draft.intent)
        return (
          <div
            key={draft.id}
            style={{
              background: 'white',
              borderRadius: '16px',
              padding: '20px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
              border: '1px solid #e5e7eb',
              transition: 'all 0.3s ease'
            }}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              flexWrap: 'wrap',
              gap: '15px',
              marginBottom: '15px'
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '8px' }}>
                  <h4 style={{ fontSize: '16px', fontWeight: '600', margin: 0, color: '#1f2937' }}>
                    {draft.subject || draft.email_subject || 'Draft Reply'}
                  </h4>
                  <span style={{
                    fontSize: '11px',
                    padding: '4px 10px',
                    borderRadius: '20px',
                    background: intentColor.bg,
                    color: intentColor.color
                  }}>
                    {getIntentLabel(draft.intent_used || draft.intent)}
                  </span>
                </div>
                <p style={{ fontSize: '13px', color: '#6b7280', margin: '0 0 5px 0' }}>
                  📧 From: {draft.from_email || 'Unknown sender'}
                </p>
                <p style={{ fontSize: '11px', color: '#9ca3af', margin: 0 }}>
                  Generated {formatDate(draft.created_at)}
                </p>
              </div>
              
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={() => onViewDetails && onViewDetails(draft)}
                  style={{
                    padding: '8px 16px',
                    background: '#f3f4f6',
                    color: '#374151',
                    border: 'none',
                    borderRadius: '10px',
                    fontSize: '13px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <span>👁️</span> View
                </button>
                <button
                  onClick={() => onReject && onReject(draft.id)}
                  style={{
                    padding: '8px 16px',
                    background: '#ef4444',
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
                  <span>🗑️</span> Reject
                </button>
                <button
                  onClick={() => onApprove && onApprove(draft.id)}
                  style={{
                    padding: '8px 20px',
                    background: 'linear-gradient(135deg, #10b981, #059669)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    fontSize: '13px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <span>✅</span> Approve & Send
                </button>
              </div>
            </div>
            
            {/* Draft Preview */}
            <div style={{
              background: '#f9fafb',
              borderRadius: '12px',
              padding: '14px',
              marginTop: '10px',
              border: '1px solid #e5e7eb'
            }}>
              <p style={{
                fontSize: '13px',
                color: '#374151',
                lineHeight: '1.5',
                margin: 0,
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word'
              }}>
                {draft.generated_reply || draft.reply || 'No content available'}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default ApprovalQueue