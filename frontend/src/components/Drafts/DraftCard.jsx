import React, { useState } from 'react'
import DraftEditor from './DraftEditor'

const DraftCard = ({ draft, onRefresh, onApprove, onReject, onEdit }) => {
  const [editing, setEditing] = useState(false)
  const [editedReply, setEditedReply] = useState(draft?.generated_reply || draft?.reply || '')
  const [loading, setLoading] = useState(false)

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

  const handleApprove = async () => {
    setLoading(true)
    if (onApprove) {
      await onApprove(draft.id, editing ? editedReply : null)
    }
    setLoading(false)
  }

  const handleReject = async () => {
    if (window.confirm('Are you sure you want to reject this draft?')) {
      setLoading(true)
      if (onReject) {
        await onReject(draft.id)
      }
      setLoading(false)
    }
  }

  const handleSaveEdit = () => {
    setEditing(false)
    if (onEdit) {
      onEdit(draft.id, editedReply)
    }
  }

  return (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: '20px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
      border: '1px solid #e5e7eb',
      transition: 'all 0.3s ease'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '16px',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', margin: 0, color: '#1f2937' }}>
              Draft Reply
            </h3>
            <span style={{
              fontSize: '11px',
              padding: '4px 10px',
              borderRadius: '20px',
              background: '#fef3c7',
              color: '#d97706'
            }}>
              {getIntentLabel(draft.intent_used || draft.intent)}
            </span>
          </div>
          <p style={{ fontSize: '13px', color: '#6b7280', margin: 0 }}>
            For: {draft.subject || draft.email_subject || 'Email thread'}
          </p>
          <p style={{ fontSize: '11px', color: '#9ca3af', margin: '5px 0 0 0' }}>
            Generated {formatDate(draft.created_at)}
          </p>
        </div>
        
        {!editing && (
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={() => setEditing(true)}
              style={{
                padding: '8px 16px',
                background: '#3b82f6',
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
              <span>✏️</span> Edit
            </button>
            <button
              onClick={handleReject}
              disabled={loading}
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
              onClick={handleApprove}
              disabled={loading}
              style={{
                padding: '8px 20px',
                background: loading ? '#9ca3af' : 'linear-gradient(135deg, #10b981, #059669)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                fontSize: '13px',
                fontWeight: '500',
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              {loading ? <span>⏳</span> : <span>✅</span>}
              {loading ? 'Processing...' : 'Approve & Send'}
            </button>
          </div>
        )}
      </div>
      
      {/* Draft Content */}
      {editing ? (
        <DraftEditor
          content={editedReply}
          onChange={setEditedReply}
          onSave={handleSaveEdit}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <div style={{
          background: '#f9fafb',
          borderRadius: '12px',
          padding: '16px',
          border: '1px solid #e5e7eb'
        }}>
          <p style={{
            fontSize: '14px',
            color: '#374151',
            lineHeight: '1.6',
            margin: 0,
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word'
          }}>
            {editedReply || draft.generated_reply || draft.reply || 'No content available'}
          </p>
        </div>
      )}
    </div>
  )
}

export default DraftCard