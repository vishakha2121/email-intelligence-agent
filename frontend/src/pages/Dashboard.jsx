
import React, { useState } from 'react'

const Dashboard = ({ onNavigate }) => {
  const [loading, setLoading] = useState(false)
  const [stats, setStats] = useState({
    totalEmails: 128,
    pendingApprovals: 8,
    approvedReplies: 94,
    aiAccuracy: 94
  })
  
  const [recentEmails, setRecentEmails] = useState([
    { id: 1, from_email: 'john@example.com', subject: 'Meeting Request', intent: 'meeting_request', time: '2 min ago' },
    { id: 2, from_email: 'sarah@example.com', subject: 'Question about API', intent: 'question', time: '15 min ago' },
    { id: 3, from_email: 'mike@example.com', subject: 'PR Review Needed', intent: 'task_assignment', time: '1 hour ago' }
  ])

  const handleFetchEmails = () => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      alert('✅ 5 new emails fetched successfully!\n\nCheck your Inbox to see them.')
      // Update stats
      setStats(prev => ({
        ...prev,
        totalEmails: prev.totalEmails + 5,
        pendingApprovals: prev.pendingApprovals + 2
      }))
    }, 1500)
  }

  const statsCards = [
    { title: 'Total Emails', value: stats.totalEmails, icon: '📧', change: '+12%', color: '#667eea' },
    { title: 'Pending Approvals', value: stats.pendingApprovals, icon: '⏰', change: '+3%', color: '#f59e0b' },
    { title: 'Approved Replies', value: stats.approvedReplies, icon: '✅', change: '+18%', color: '#10b981' },
    { title: 'AI Accuracy', value: `${stats.aiAccuracy}%`, icon: '📈', change: '+7%', color: '#8b5cf6' }
  ]

  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
      {/* Header with Fetch Button */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '30px',
        flexWrap: 'wrap',
        gap: '15px'
      }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: '700', margin: 0, color: '#1f2937' }}>
            Dashboard
          </h1>
          <p style={{ color: '#6b7280', margin: '5px 0 0 0' }}>
            Welcome back! Here's your email activity summary
          </p>
        </div>
        
        {/* Fetch New Emails Button */}
        <button
          onClick={handleFetchEmails}
          disabled={loading}
          style={{
            padding: '12px 24px',
            background: loading ? '#9ca3af' : 'linear-gradient(135deg, #667eea, #764ba2)',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: loading ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'all 0.3s',
            boxShadow: loading ? 'none' : '0 4px 12px rgba(102,126,234,0.3)'
          }}
        >
          <span style={{ fontSize: '18px' }}>{loading ? '⏳' : '🔄'}</span>
          {loading ? 'Fetching...' : 'Fetch New Emails'}
        </button>
      </div>

      {/* Stats Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '20px',
        marginBottom: '32px'
      }}>
        {statsCards.map((stat, index) => (
          <div key={index} style={{
            background: 'white',
            borderRadius: '20px',
            padding: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            border: '1px solid #e5e7eb',
            transition: 'transform 0.3s, boxShadow 0.3s'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{
                width: '50px',
                height: '50px',
                background: `${stat.color}15`,
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px'
              }}>
                {stat.icon}
              </div>
              <span style={{ color: '#10b981', fontSize: '13px', fontWeight: '600' }}>{stat.change}</span>
            </div>
            <h2 style={{ fontSize: '32px', fontWeight: '700', margin: '0 0 5px 0', color: '#1f2937' }}>
              {stat.value}
            </h2>
            <p style={{ color: '#6b7280', margin: 0 }}>{stat.title}</p>
          </div>
        ))}
      </div>

      {/* Recent Emails Section */}
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '24px',
        border: '1px solid #e5e7eb',
        marginBottom: '32px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px'
        }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', margin: 0 }}>Recent Emails</h3>
          <button
            onClick={() => onNavigate && onNavigate('inbox')}
            style={{
              background: 'none',
              border: 'none',
              color: '#667eea',
              fontSize: '13px',
              cursor: 'pointer'
            }}
          >
            View all →
          </button>
        </div>
        
        {recentEmails.map((email) => (
          <div key={email.id} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px',
            borderBottom: '1px solid #e5e7eb',
            cursor: 'pointer',
            transition: 'background 0.3s'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                background: '#f3f4f6',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px'
              }}>📧</div>
              <div>
                <p style={{ fontWeight: '500', margin: '0 0 4px 0', color: '#1f2937' }}>
                  {email.subject}
                </p>
                <p style={{ fontSize: '12px', color: '#6b7280', margin: 0 }}>
                  From: {email.from_email}
                </p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <span style={{
                fontSize: '11px',
                padding: '4px 10px',
                borderRadius: '20px',
                background: '#f3f4f6',
                color: '#4b5563'
              }}>{email.intent}</span>
              <span style={{ fontSize: '11px', color: '#9ca3af' }}>{email.time}</span>
            </div>
          </div>
        ))}
      </div>

      {/* AI Insight Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        borderRadius: '20px',
        padding: '24px',
        color: 'white'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '40px' }}>🤖</span>
          <div style={{ flex: 1 }}>
            <h3 style={{ margin: '0 0 5px 0' }}>AI Insight</h3>
            <p style={{ margin: 0, opacity: 0.9, fontSize: '14px' }}>
              You have {stats.pendingApprovals} pending approvals. Review them now to keep your workflow moving.
            </p>
          </div>
          <button
            onClick={() => onNavigate && onNavigate('pending')}
            style={{
              padding: '12px 24px',
              background: 'white',
              color: '#667eea',
              border: 'none',
              borderRadius: '12px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Review Now →
          </button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
