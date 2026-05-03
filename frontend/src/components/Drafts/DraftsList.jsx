import React from 'react'
import DraftCard from './DraftCard'

const DraftsList = ({ drafts, loading, onRefresh, onApprove, onReject, onEdit }) => {
  if (loading) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '60px',
        color: '#6b7280'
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
        <p>Loading drafts...</p>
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
        <span style={{ fontSize: '48px', display: 'block', marginBottom: '10px' }}>📝</span>
        <p style={{ color: '#6b7280', margin: 0, fontSize: '16px' }}>No pending drafts</p>
        <p style={{ fontSize: '13px', color: '#9ca3af', marginTop: '8px' }}>
          Drafts will appear here after generating replies from emails
        </p>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '5px'
      }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: '#1f2937' }}>
          Pending Drafts ({drafts.length})
        </h3>
        {onRefresh && (
          <button
            onClick={onRefresh}
            style={{
              padding: '8px 16px',
              background: '#f3f4f6',
              border: 'none',
              borderRadius: '10px',
              fontSize: '13px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <span>🔄</span> Refresh
          </button>
        )}
      </div>
      
      {drafts.map((draft) => (
        <DraftCard
          key={draft.id}
          draft={draft}
          onRefresh={onRefresh}
          onApprove={onApprove}
          onReject={onReject}
          onEdit={onEdit}
        />
      ))}
    </div>
  )
}

export default DraftsList