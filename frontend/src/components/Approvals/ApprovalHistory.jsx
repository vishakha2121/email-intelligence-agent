import React, { useState } from 'react'

const ApprovalHistory = ({ history, loading }) => {
  const [expandedId, setExpandedId] = useState(null)

  const getActionBadge = (action) => {
    const actions = {
      approve: { label: 'Approved', color: '#10b981', bg: '#10b98115', icon: '✅' },
      reject: { label: 'Rejected', color: '#ef4444', bg: '#ef444415', icon: '❌' },
      edit: { label: 'Edited', color: '#f59e0b', bg: '#f59e0b15', icon: '✏️' }
    }
    return actions[action] || actions.approve
  }

  const formatFullDate = (dateString) => {
    if (!dateString) return 'Unknown date'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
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
        <p style={{ color: '#6b7280' }}>Loading history...</p>
      </div>
    )
  }

  if (!history || history.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '60px',
        background: 'white',
        borderRadius: '16px',
        border: '1px solid #e5e7eb'
      }}>
        <span style={{ fontSize: '48px', display: 'block', marginBottom: '10px' }}>📜</span>
        <p style={{ color: '#6b7280', margin: 0, fontSize: '16px' }}>No approval history yet</p>
        <p style={{ fontSize: '13px', color: '#9ca3af', marginTop: '8px' }}>
          Approve or reject drafts to see them here.
        </p>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '10px'
      }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: '#1f2937' }}>
          Approval History ({history.length})
        </h3>
      </div>
      
      {history.map((item) => {
        const action = getActionBadge(item.action)
        const isExpanded = expandedId === item.id
        
        return (
          <div
            key={item.id}
            style={{
              background: 'white',
              borderRadius: '12px',
              padding: '16px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
              border: '1px solid #e5e7eb',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onClick={() => setExpandedId(isExpanded ? null : item.id)}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '10px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '20px' }}>{action.icon}</span>
                <div>
                  <p style={{ fontSize: '14px', fontWeight: '500', margin: 0, color: '#1f2937' }}>
                    Draft #{item.draft_id || item.id}
                  </p>
                  <p style={{ fontSize: '12px', color: '#6b7280', margin: '4px 0 0 0' }}>
                    {item.email_subject || item.subject || 'Email reply'}
                  </p>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{
                  fontSize: '11px',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  background: action.bg,
                  color: action.color
                }}>
                  {action.label}
                </span>
                <span style={{ fontSize: '11px', color: '#9ca3af' }}>
                  {formatFullDate(item.timestamp || item.approved_at)}
                </span>
                <span style={{ fontSize: '14px', color: '#9ca3af' }}>
                  {isExpanded ? '▲' : '▼'}
                </span>
              </div>
            </div>
            
            {/* Expanded Details */}
            {isExpanded && (
              <div style={{
                marginTop: '16px',
                paddingTop: '16px',
                borderTop: '1px solid #e5e7eb'
              }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '12px',
                  marginBottom: '12px'
                }}>
                  <div>
                    <p style={{ fontSize: '11px', color: '#6b7280', margin: '0 0 4px 0' }}>From</p>
                    <p style={{ fontSize: '13px', margin: 0, color: '#374151' }}>{item.from_email || 'Unknown'}</p>
                  </div>
                  <div>
                    <p style={{ fontSize: '11px', color: '#6b7280', margin: '0 0 4px 0' }}>Approved By</p>
                    <p style={{ fontSize: '13px', margin: 0, color: '#374151' }}>{item.approved_by || 'Admin'}</p>
                  </div>
                </div>
                
                <div>
                  <p style={{ fontSize: '11px', color: '#6b7280', margin: '0 0 8px 0' }}>Reply Content</p>
                  <div style={{
                    background: '#f9fafb',
                    borderRadius: '10px',
                    padding: '12px',
                    border: '1px solid #e5e7eb'
                  }}>
                    <p style={{
                      fontSize: '12px',
                      color: '#374151',
                      lineHeight: '1.5',
                      margin: 0,
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word'
                    }}>
                      {item.generated_reply || item.reply || 'No content available'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default ApprovalHistory