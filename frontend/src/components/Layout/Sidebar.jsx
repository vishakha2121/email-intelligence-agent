import React from 'react'

const Sidebar = () => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'inbox', label: 'Inbox', icon: '📧' },
    { id: 'pending', label: 'Pending Approvals', icon: '⏰' },
    { id: 'history', label: 'History', icon: '✅' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ]

  return (
    <div style={{
      width: '260px',
      height: '100vh',
      background: 'white',
      borderRight: '1px solid #e5e7eb',
      position: 'fixed',
      left: 0,
      top: 0,
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Logo Section */}
      <div style={{
        padding: '24px 20px',
        borderBottom: '1px solid #e5e7eb',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '22px'
        }}>
          🤖
        </div>
        <div>
          <h2 style={{ fontSize: '18px', margin: 0, fontWeight: 'bold' }}>Email Agent</h2>
          <p style={{ fontSize: '11px', margin: 0, color: '#6b7280' }}>AI Powered</p>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav style={{ flex: 1, padding: '20px' }}>
        {menuItems.map((item) => (
          <div
            key={item.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              marginBottom: '8px',
              borderRadius: '12px',
              cursor: 'pointer',
              transition: 'all 0.3s',
              background: item.id === 'dashboard' ? 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)' : 'transparent',
              color: item.id === 'dashboard' ? '#667eea' : '#4b5563'
            }}
            onMouseEnter={(e) => {
              if (item.id !== 'dashboard') {
                e.currentTarget.style.background = '#f3f4f6'
              }
            }}
            onMouseLeave={(e) => {
              if (item.id !== 'dashboard') {
                e.currentTarget.style.background = 'transparent'
              }
            }}
          >
            <span style={{ fontSize: '20px' }}>{item.icon}</span>
            <span style={{ fontSize: '14px', fontWeight: '500' }}>{item.label}</span>
          </div>
        ))}
      </nav>

      {/* Footer Section */}
      <div style={{
        padding: '20px',
        borderTop: '1px solid #e5e7eb',
        background: 'linear-gradient(135deg, #667eea10 0%, #764ba210 100%)',
        margin: '16px',
        borderRadius: '12px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
          <span style={{ fontSize: '18px' }}>⚡</span>
          <span style={{ fontSize: '12px', fontWeight: '600', color: '#667eea' }}>AI Status</span>
        </div>
        <p style={{ fontSize: '11px', color: '#6b7280', margin: '0 0 10px 0' }}>Gemini AI Active</p>
        <div style={{
          height: '4px',
          background: '#e5e7eb',
          borderRadius: '10px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: '70%',
            height: '100%',
            background: 'linear-gradient(90deg, #667eea, #764ba2)',
            borderRadius: '10px'
          }}></div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar