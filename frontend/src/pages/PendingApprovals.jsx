import React, { useState, useEffect } from 'react'
import ApprovalQueue from '../components/Approvals/ApprovalQueue'

const PendingApprovals = () => {
  const [drafts, setDrafts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDrafts()
  }, [])

  const fetchDrafts = () => {
    setLoading(true)
    setTimeout(() => {
      const sampleDrafts = [
        { id: 1, email_id: 1, subject: 'Meeting Request for Q4 Planning', from_email: 'john.smith@company.com', intent_used: 'meeting_request', generated_reply: 'Hi John,\n\nI am available for the meeting on Thursday at 2 PM. Does that work for you?\n\nBest regards,\nAI Assistant', created_at: new Date(Date.now() - 30 * 60000).toISOString() },
        { id: 2, email_id: 2, subject: 'Question about API Integration', from_email: 'sarah.johnson@startup.io', intent_used: 'question', generated_reply: 'Hi Sarah,\n\nThank you for reaching out. To integrate our API, you need to first obtain an API key from your dashboard. Then use the key in the Authorization header.\n\nLet me know if you need further assistance.\n\nBest regards,\nAI Assistant', created_at: new Date(Date.now() - 45 * 60000).toISOString() }
      ]
      setDrafts(sampleDrafts)
      setLoading(false)
    }, 1000)
  }

  const handleApprove = async (draftId, editedReply = null) => {
    console.log('Approving draft:', draftId, editedReply)
    alert(`Draft ${draftId} approved and sent!`)
    fetchDrafts()
  }

  const handleReject = async (draftId) => {
    console.log('Rejecting draft:', draftId)
    alert(`Draft ${draftId} rejected`)
    fetchDrafts()
  }

  const handleViewDetails = (draft) => {
    console.log('Viewing draft details:', draft)
    alert(`Viewing draft: ${draft.subject}`)
  }

  return (
    <div>
      <div style={{ marginBottom: '25px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', margin: 0, color: '#1f2937' }}>
          Pending Approvals
        </h1>
        <p style={{ color: '#6b7280', margin: '5px 0 0 0' }}>
          Review and approve AI-generated draft replies
        </p>
      </div>

      <ApprovalQueue
        drafts={drafts}
        loading={loading}
        onApprove={handleApprove}
        onReject={handleReject}
        onViewDetails={handleViewDetails}
      />
    </div>
  )
}

export default PendingApprovals