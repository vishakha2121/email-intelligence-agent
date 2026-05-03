import React, { useState } from 'react'

const Header = ({ setIsAuthenticated }) => {
  const [showNotifications, setShowNotifications] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem('token')
    if (setIsAuthenticated) {
      setIsAuthenticated(false)
    }
    window.location.href = '/'
  }

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      right: 0,
      left: '260px',
      height: '70px',
      background: 'white',
      borderBottom: '1px solid #e5e7eb',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 30px',
      zIndex: 10
    }}>
      {/* Search Bar */}
      <div style={{ flex: 1, maxWidth: '400px' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          background: '#f9fafb',
          borderRadius: '12px',
          padding: '8px 16px',
          border: '1px solid #e5e7eb'
        }}>
          <span style={{ fontSize: '18px', marginRight: '10px', color: '#9ca3af' }}>🔍</span>
          <input
            type="text"
            placeholder="Search emails..."
            style={{
              width: '100%',
              border: 'none',
              background: 'transparent',
              outline: 'none',
              fontSize: '14px'
            }}
          />
        </div>
      </div>

      {/* Right Section */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        {/* Notification Bell */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '22px',
              cursor: 'pointer',
              position: 'relative',
              padding: '8px'
            }}
          >
            🔔
            <span style={{
              position: 'absolute',
              top: '5px',
              right: '3px',
              width: '8px',
              height: '8px',
              background: '#ef4444',
              borderRadius: '50%'
            }}></span>
          </button>

          {/* Notification Dropdown */}
          {showNotifications && (
            <div style={{
              position: 'absolute',
              top: '45px',
              right: 0,
              width: '300px',
              background: 'white',
              borderRadius: '12px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
              border: '1px solid #e5e7eb',
              overflow: 'hidden',
              zIndex: 20
            }}>
              <div style={{
                padding: '12px 16px',
                borderBottom: '1px solid #e5e7eb',
                fontWeight: '600',
                fontSize: '14px'
              }}>
                Notifications
              </div>
              <div style={{ padding: '20px', textAlign: 'center', color: '#9ca3af', fontSize: '13px' }}>
                No new notifications
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          paddingLeft: '20px',
          borderLeft: '1px solid #e5e7eb'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '18px',
            color: 'white'
          }}>
            👤
          </div>
          <div>
            <p style={{ fontSize: '14px', fontWeight: '500', margin: 0 }}>Demo User</p>
            <p style={{ fontSize: '11px', color: '#6b7280', margin: 0 }}>admin@example.com</p>
          </div>
          <button
            onClick={handleLogout}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '20px',
              cursor: 'pointer',
              padding: '8px',
              marginLeft: '5px'
            }}
          >
            🚪
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header