import React, { useState, useEffect } from 'react'
import ApprovalHistory from '../components/Approvals/ApprovalHistory'

const ApprovedHistory = () => {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHistory()
  }, [])

  const fetchHistory = () => {
    setLoading(true)
    setTimeout(() => {
      const sampleHistory = [
        { id: 1, draft_id: 1, action: 'approve', subject: 'Meeting Request for Q4 Planning', from_email: 'john.smith@company.com', generated_reply: 'Hi John,\n\nI am available on Thursday at 2 PM.\n\nBest regards,\nAI Assistant', approved_by: 'Admin', timestamp: new Date(Date.now() - 2 * 60 * 60000).toISOString() },
        { id: 2, draft_id: 2, action: 'approve', subject: 'Question about API Integration', from_email: 'sarah.johnson@startup.io', generated_reply: 'Hi Sarah,\n\nHere is the API documentation link...', approved_by: 'Admin', timestamp: new Date(Date.now() - 3 * 60 * 60000).toISOString() },
        { id: 3, draft_id: 3, action: 'reject', subject: 'Spam Email', from_email: 'info@spam.com', generated_reply: 'Not applicable', approved_by: 'Admin', timestamp: new Date(Date.now() - 5 * 60 * 60000).toISOString() }
      ]
      setHistory(sampleHistory)
      setLoading(false)
    }, 1000)
  }

  return (
    <div>
      <div style={{ marginBottom: '25px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', margin: 0, color: '#1f2937' }}>
          Approval History
        </h1>
        <p style={{ color: '#6b7280', margin: '5px 0 0 0' }}>
          Track all approved and rejected drafts
        </p>
      </div>

      <ApprovalHistory
        history={history}
        loading={loading}
      />
    </div>
  )
}

export default ApprovedHistory