import React from 'react'

const RecentEmails = ({ emails, onViewAll }) => {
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

  const formatTime = (dateString) => {
    if (!dateString) return 'Just now'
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

  const displayEmails = emails && emails.length > 0 ? emails.slice(0, 5) : [
    { id: 1, from_email: 'john@example.com', subject: 'Meeting Request', intent: 'meeting_request', received_at: new Date().toISOString() },
    { id: 2, from_email: 'sarah@example.com', subject: 'Question about API', intent: 'question', received_at: new Date(Date.now() - 15 * 60000).toISOString() },
    { id: 3, from_email: 'mike@example.com', subject: 'PR Review Needed', intent: 'task_assignment', received_at: new Date(Date.now() - 60 * 60000).toISOString() }
  ]

  return (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: '20px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
      border: '1px solid #e5e7eb'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px'
      }}>
        <h3 style={{
          fontSize: '18px',
          fontWeight: '600',
          margin: 0,
          color: '#1f2937'
        }}>
          Recent Emails
        </h3>
        {onViewAll && (
          <button
            onClick={onViewAll}
            style={{
              background: 'none',
              border: 'none',
              color: '#667eea',
              fontSize: '13px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '5px'
            }}
          >
            View all <span style={{ fontSize: '16px' }}>→</span>
          </button>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {displayEmails.map((email) => {
          const intent = getIntentBadge(email.intent)
          return (
            <div
              key={email.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px',
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                border: '1px solid transparent'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#f9fafb'
                e.currentTarget.style.borderColor = '#e5e7eb'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.borderColor = 'transparent'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  background: '#f3f4f6',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '18px'
                }}>
                  📧
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{
                    fontSize: '14px',
                    fontWeight: '500',
                    margin: '0 0 4px 0',
                    color: '#1f2937'
                  }}>
                    {email.subject}
                  </p>
                  <p style={{
                    fontSize: '12px',
                    color: '#6b7280',
                    margin: 0
                  }}>
                    From: {email.from_email}
                  </p>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                    <span style={{
                      fontSize: '11px',
                      padding: '2px 8px',
                      borderRadius: '20px',
                      background: intent.bg,
                      color: intent.color
                    }}>
                      {intent.label}
                    </span>
                  </div>
                </div>
              </div>
              <span style={{
                fontSize: '11px',
                color: '#9ca3af'
              }}>
                {formatTime(email.received_at)}
              </span>
            </div>
          )
        })}
      </div>

      {(!emails || emails.length === 0) && (
        <div style={{
          textAlign: 'center',
          padding: '40px',
          color: '#9ca3af'
        }}>
          <span style={{ fontSize: '48px', display: 'block', marginBottom: '10px' }}>📭</span>
          <p style={{ margin: 0 }}>No emails yet</p>
        </div>
      )}
    </div>
  )
}

export default RecentEmails