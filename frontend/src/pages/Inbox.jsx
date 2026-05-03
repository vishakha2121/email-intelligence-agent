import React, { useState, useEffect } from 'react'
import EmailList from '../components/Emails/EmailList'
import EmailDetail from '../components/Emails/EmailDetail'

const Inbox = () => {
  const [emails, setEmails] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedEmail, setSelectedEmail] = useState(null)

  useEffect(() => {
    fetchEmails()
  }, [])

  const fetchEmails = () => {
    setLoading(true)
    setTimeout(() => {
      const sampleEmails = [
        { id: 1, gmail_message_id: 'msg_001', from_email: 'john.smith@company.com', subject: 'Meeting Request for Q4 Planning', body_text: 'Hi team,\n\nCan we schedule a meeting to discuss Q4 goals? Please let me know your availability.\n\nThanks,\nJohn', intent: 'meeting_request', confidence_score: 0.94, status: 'new', received_at: new Date(Date.now() - 2 * 60000).toISOString() },
        { id: 2, gmail_message_id: 'msg_002', from_email: 'sarah.johnson@startup.io', subject: 'Question about API Integration', body_text: 'Hello,\n\nI am integrating your API and have a question about authentication. Could you please explain how to get an access token?\n\nBest,\nSarah', intent: 'question', confidence_score: 0.89, status: 'new', received_at: new Date(Date.now() - 15 * 60000).toISOString() },
        { id: 3, gmail_message_id: 'msg_003', from_email: 'mike.chen@techcorp.com', subject: 'PR #123 - Please Review', body_text: 'Hi,\n\nCould you please review my pull request #123 when you get a chance? It has been waiting for review for 2 days.\n\nThanks,\nMike', intent: 'task_assignment', confidence_score: 0.92, status: 'processed', received_at: new Date(Date.now() - 60 * 60000).toISOString() },
        { id: 4, gmail_message_id: 'msg_004', from_email: 'lisa.wong@designstudio.com', subject: 'New Design Assets Ready', body_text: 'Hi team,\n\nThe new design assets for the homepage are now ready. You can download them from the link below.\n\nBest,\nLisa', intent: 'information_request', confidence_score: 0.87, status: 'new', received_at: new Date(Date.now() - 120 * 60000).toISOString() }
      ]
      setEmails(sampleEmails)
      setLoading(false)
    }, 1000)
  }

  const handleEmailClick = (email) => {
    setSelectedEmail(email)
  }

  const handleGenerateDraft = (emailId) => {
    alert(`Generating draft for email ID: ${emailId}`)
  }

  return (
    <div>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '25px',
        flexWrap: 'wrap',
        gap: '15px'
      }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: '700', margin: 0, color: '#1f2937' }}>
            Inbox
          </h1>
          <p style={{ color: '#6b7280', margin: '5px 0 0 0' }}>
            Manage and respond to your emails
          </p>
        </div>
        <button
          onClick={fetchEmails}
          style={{
            padding: '10px 20px',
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
      </div>

      <EmailList 
        emails={emails}
        loading={loading}
        onRefresh={fetchEmails}
      />

      {selectedEmail && (
        <EmailDetail
          email={selectedEmail}
          onClose={() => setSelectedEmail(null)}
          onGenerateDraft={handleGenerateDraft}
        />
      )}
    </div>
  )
}

export default Inbox