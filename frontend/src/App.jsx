import React, { useState } from 'react'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard')
  
  const [stats, setStats] = useState({
    totalEmails: 128,
    pendingApprovals: 8,
    approvedReplies: 94,
    aiAccuracy: 94
  })
  
  const [recentEmails, setRecentEmails] = useState([
    { id: 1, from: 'john@example.com', subject: 'Meeting Request', intent: 'Meeting', time: '2 min ago' },
    { id: 2, from: 'sarah@example.com', subject: 'Question about API', intent: 'Question', time: '15 min ago' },
    { id: 3, from: 'mike@example.com', subject: 'PR Review Needed', intent: 'Task', time: '1 hour ago' }
  ])
  
  const [pendingDrafts, setPendingDrafts] = useState([
    { id: 1, subject: 'Meeting Request Reply', reply: 'Hi John, I am available on Thursday at 2 PM. Does that work for you?', intent: 'Meeting' }
  ])
  
  const [history, setHistory] = useState([
    { id: 1, subject: 'Previous Email', action: 'Approved', time: 'Yesterday', reply: 'Thank you for your email. I will get back to you soon.' }
  ])

  const handleLogin = (e) => {
    e.preventDefault()
    if (email && password) {
      setLoading(true)
      setTimeout(() => {
        setIsLoggedIn(true)
        setLoading(false)
      }, 500)
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setEmail('')
    setPassword('')
  }

  const handleFetchEmails = () => {
    setLoading(true)
    setTimeout(() => {
      const newEmail = {
        id: recentEmails.length + 1,
        from: 'new@example.com',
        subject: `New Email ${recentEmails.length + 1}`,
        intent: 'New',
        time: 'Just now'
      }
      setRecentEmails([newEmail, ...recentEmails])
      setStats({
        ...stats,
        totalEmails: stats.totalEmails + 1,
        pendingApprovals: stats.pendingApprovals + 1
      })
      alert(' New email fetched successfully! Check your Inbox.')
      setLoading(false)
    }, 1000)
  }

  const handleGenerateDraft = (emailSubject) => {
    const newDraft = {
      id: pendingDrafts.length + 1,
      subject: `Draft for: ${emailSubject}`,
      reply: `This is an AI-generated reply for "${emailSubject}".\n\nBest regards,\nAI Assistant`,
      intent: 'Auto Generated'
    }
    setPendingDrafts([...pendingDrafts, newDraft])
    setStats({
      ...stats,
      pendingApprovals: stats.pendingApprovals + 1
    })
    alert(` Draft generated for: ${emailSubject}`)
  }

  const handleApproveDraft = (draftId) => {
    const draft = pendingDrafts.find(d => d.id === draftId)
    setPendingDrafts(pendingDrafts.filter(d => d.id !== draftId))
    setHistory([{ id: Date.now(), subject: draft.subject, action: 'Approved', time: 'Just now', reply: draft.reply }, ...history])
    setStats({
      ...stats,
      approvedReplies: stats.approvedReplies + 1,
      pendingApprovals: stats.pendingApprovals - 1
    })
    alert(' Draft approved and email sent!')
  }

  const handleRejectDraft = (draftId) => {
    setPendingDrafts(pendingDrafts.filter(d => d.id !== draftId))
    setStats({
      ...stats,
      pendingApprovals: stats.pendingApprovals - 1
    })
    alert(' Draft rejected')
  }

  if (!isLoggedIn) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}>
        <div style={{
          background: 'white',
          borderRadius: '24px',
          padding: '48px',
          width: '100%',
          maxWidth: '440px',
          boxShadow: '0 25px 50px rgba(0,0,0,0.25)'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div style={{
              width: '70px',
              height: '70px',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              borderRadius: '20px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px'
            }}>
              <span style={{ fontSize: '35px' }}>📧</span>
            </div>
            <h1 style={{ fontSize: '28px', fontWeight: '700', margin: 0, color: '#1f2937' }}>Email Agent</h1>
            <p style={{ color: '#6b7280', marginTop: '8px' }}>AI-Powered Email Assistant</p>
          </div>
          
          <form onSubmit={handleLogin}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              style={{
                width: '100%',
                padding: '14px',
                marginBottom: '16px',
                border: '1px solid #e5e7eb',
                borderRadius: '12px',
                fontSize: '14px',
                outline: 'none'
              }}
              required
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              style={{
                width: '100%',
                padding: '14px',
                marginBottom: '24px',
                border: '1px solid #e5e7eb',
                borderRadius: '12px',
                fontSize: '14px',
                outline: 'none'
              }}
              required
            />
            <button
              type="submit"
              style={{
                width: '100%',
                padding: '14px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              {loading ? 'Loading...' : 'Sign In'}
            </button>
          </form>
          <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '12px', color: '#9ca3af' }}>
            Demo: any email / any password
          </p>
        </div>
      </div>
    )
  }

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'inbox', label: 'Inbox', icon: '📧' },
    { id: 'pending', label: 'Pending Approvals', icon: '⏰' },
    { id: 'history', label: 'History', icon: '✅' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ]

  const statsCards = [
    { title: 'Total Emails', value: stats.totalEmails, icon: '📧', change: '+12%', color: '#667eea' },
    { title: 'Pending Approvals', value: stats.pendingApprovals, icon: '⏰', change: '+3%', color: '#f59e0b' },
    { title: 'Approved Replies', value: stats.approvedReplies, icon: '✅', change: '+18%', color: '#10b981' },
    { title: 'AI Accuracy', value: `${stats.aiAccuracy}%`, icon: '📈', change: '+7%', color: '#8b5cf6' }
  ]

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard':
        return (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '15px' }}>
              <div>
                <h1 style={{ fontSize: '28px', fontWeight: '700', margin: 0, color: '#1f2937' }}>Dashboard</h1>
                <p style={{ color: '#6b7280', margin: '5px 0 0 0' }}>Welcome back! Here's your email activity summary</p>
              </div>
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
                  gap: '8px'
                }}
              >
                <span>{loading ? '⏳' : '🔄'}</span>
                {loading ? 'Fetching...' : 'Fetch New Emails'}
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '32px' }}>
              {statsCards.map((stat, index) => (
                <div key={index} style={{ background: 'white', borderRadius: '20px', padding: '20px', border: '1px solid #e5e7eb' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <div style={{ width: '50px', height: '50px', background: `${stat.color}15`, borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>
                      {stat.icon}
                    </div>
                    <span style={{ color: '#10b981', fontSize: '13px', fontWeight: '600' }}>{stat.change}</span>
                  </div>
                  <h2 style={{ fontSize: '32px', fontWeight: '700', margin: '0 0 5px 0', color: '#1f2937' }}>{stat.value}</h2>
                  <p style={{ color: '#6b7280', margin: 0 }}>{stat.title}</p>
                </div>
              ))}
            </div>

            <div style={{ background: 'white', borderRadius: '20px', padding: '24px', border: '1px solid #e5e7eb' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px' }}>Recent Emails</h3>
              {recentEmails.map((email) => (
                <div key={email.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderBottom: '1px solid #e5e7eb' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '40px', height: '40px', background: '#f3f4f6', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' }}>📧</div>
                    <div>
                      <p style={{ fontWeight: '500', margin: '0 0 4px 0', color: '#1f2937' }}>{email.subject}</p>
                      <p style={{ fontSize: '12px', color: '#6b7280', margin: 0 }}>From: {email.from}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <button
                      onClick={() => handleGenerateDraft(email.subject)}
                      style={{ padding: '6px 12px', background: '#667eea', color: 'white', border: 'none', borderRadius: '8px', fontSize: '11px', cursor: 'pointer' }}
                    >
                      Generate Draft
                    </button>
                    <span style={{ fontSize: '11px', color: '#9ca3af' }}>{email.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '24px', background: 'linear-gradient(135deg, #667eea, #764ba2)', borderRadius: '20px', padding: '24px', color: 'white' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '40px' }}>🤖</span>
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: '0 0 5px 0' }}>AI Insight</h3>
                  <p style={{ margin: 0, opacity: 0.9, fontSize: '14px' }}>You have {stats.pendingApprovals} pending approvals. Review them now.</p>
                </div>
                <button onClick={() => setActiveTab('pending')} style={{ padding: '12px 24px', background: 'white', color: '#667eea', border: 'none', borderRadius: '12px', fontWeight: '600', cursor: 'pointer' }}>Review Now →</button>
              </div>
            </div>
          </div>
        )
      
      case 'inbox':
        return (
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '20px', color: '#1f2937' }}>Inbox</h1>
            <div style={{ background: 'white', borderRadius: '20px', padding: '24px', border: '1px solid #e5e7eb' }}>
              {recentEmails.map((email) => (
                <div key={email.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderBottom: '1px solid #e5e7eb' }}>
                  <div>
                    <p style={{ fontWeight: '500', margin: '0 0 4px 0', color: '#1f2937' }}>{email.subject}</p>
                    <p style={{ fontSize: '12px', color: '#6b7280', margin: 0 }}>From: {email.from}</p>
                  </div>
                  <button onClick={() => handleGenerateDraft(email.subject)} style={{ padding: '8px 16px', background: '#667eea', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer' }}>Generate Draft</button>
                </div>
              ))}
            </div>
          </div>
        )
      
      case 'pending':
        return (
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '20px', color: '#1f2937' }}>Pending Approvals</h1>
            {pendingDrafts.map((draft) => (
              <div key={draft.id} style={{ background: 'white', borderRadius: '20px', padding: '24px', marginBottom: '20px', border: '1px solid #e5e7eb' }}>
                <h3 style={{ marginBottom: '12px' }}>{draft.subject}</h3>
                <p style={{ color: '#4b5563', marginBottom: '16px', background: '#f9fafb', padding: '16px', borderRadius: '12px' }}>{draft.reply}</p>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button onClick={() => handleApproveDraft(draft.id)} style={{ padding: '10px 20px', background: '#10b981', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer' }}>✅ Approve & Send</button>
                  <button onClick={() => handleRejectDraft(draft.id)} style={{ padding: '10px 20px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer' }}>❌ Reject</button>
                </div>
              </div>
            ))}
            {pendingDrafts.length === 0 && <p style={{ textAlign: 'center', padding: '40px', background: 'white', borderRadius: '20px' }}>No pending drafts</p>}
          </div>
        )
      
      case 'history':
        return (
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '20px', color: '#1f2937' }}>History</h1>
            {history.map((item) => (
              <div key={item.id} style={{ background: 'white', borderRadius: '20px', padding: '20px', marginBottom: '16px', border: '1px solid #e5e7eb' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h3 style={{ margin: 0 }}>{item.subject}</h3>
                  <span style={{ color: item.action === 'Approved' ? '#10b981' : '#ef4444', fontWeight: '600' }}>{item.action}</span>
                </div>
                <p style={{ color: '#6b7280', fontSize: '13px', marginBottom: '8px' }}>{item.reply}</p>
                <p style={{ fontSize: '11px', color: '#9ca3af' }}>{item.time}</p>
              </div>
            ))}
          </div>
        )
      
      case 'settings':
        return (
          <div>
            <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '20px', color: '#1f2937' }}>Settings</h1>
            <div style={{ background: 'white', borderRadius: '20px', padding: '24px', border: '1px solid #e5e7eb' }}>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Gemini API Key</label>
                <input type="password" placeholder="Enter your API key" style={{ width: '100%', padding: '12px', border: '1px solid #e5e7eb', borderRadius: '10px' }} />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Auto-Fetch Interval (minutes)</label>
                <input type="number" defaultValue="5" style={{ width: '100px', padding: '12px', border: '1px solid #e5e7eb', borderRadius: '10px' }} />
              </div>
              <button style={{ padding: '12px 24px', background: '#667eea', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer' }}>Save Settings</button>
            </div>
          </div>
        )
      
      default:
        return null
    }
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f5f7fa' }}>
      <div style={{ width: '260px', background: 'white', position: 'fixed', left: 0, top: 0, bottom: 0, borderRight: '1px solid #e5e7eb' }}>
        <div style={{ padding: '24px', borderBottom: '1px solid #e5e7eb' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '45px', height: '45px', background: 'linear-gradient(135deg, #667eea, #764ba2)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ fontSize: '24px' }}>📧</span></div>
            <div><h2 style={{ fontSize: '18px', margin: 0 }}>Email Agent</h2><p style={{ fontSize: '11px', color: '#6b7280', margin: 0 }}>AI Powered</p></div>
          </div>
        </div>
        <nav style={{ padding: '20px' }}>
          {menuItems.map((item) => (
            <button key={item.id} onClick={() => setActiveTab(item.id)} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', marginBottom: '8px', borderRadius: '12px', border: 'none', background: activeTab === item.id ? '#667eea15' : 'transparent', color: activeTab === item.id ? '#667eea' : '#4b5563', cursor: 'pointer', fontSize: '14px', fontWeight: activeTab === item.id ? '600' : '500' }}>
              <span>{item.icon}</span> {item.label}
            </button>
          ))}
        </nav>
        <div style={{ position: 'absolute', bottom: '24px', left: '20px', right: '20px', padding: '16px', background: '#667eea10', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}><span>🤖</span><span style={{ fontSize: '12px', fontWeight: '600', color: '#667eea' }}>AI Status</span></div>
          <p style={{ fontSize: '11px', color: '#6b7280', marginBottom: '10px' }}>Gemini AI Active</p>
          <div style={{ height: '4px', background: '#e5e7eb', borderRadius: '10px', overflow: 'hidden' }}><div style={{ width: '70%', height: '100%', background: 'linear-gradient(90deg, #667eea, #764ba2)' }}></div></div>
          <button onClick={handleLogout} style={{ width: '100%', marginTop: '12px', padding: '8px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer' }}>Logout</button>
        </div>
      </div>
      <div style={{ marginLeft: '260px', flex: 1 }}>
        <div style={{ background: 'white', padding: '16px 32px', borderBottom: '1px solid #e5e7eb', position: 'sticky', top: 0, zIndex: 5 }}>
          <h1 style={{ fontSize: '20px', margin: 0 }}>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
        </div>
        <div style={{ padding: '32px' }}>
          {renderContent()}
        </div>
      </div>
    </div>
  )
}

export default App