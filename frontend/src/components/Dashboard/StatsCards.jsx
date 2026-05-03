import React from 'react'

const StatsCards = ({ stats }) => {
  const cards = [
    { 
      title: 'Total Emails', 
      value: stats?.totalEmails || 0, 
      icon: '📧', 
      color: '#667eea',
      bg: '#667eea15',
      change: '+12%'
    },
    { 
      title: 'Pending Approvals', 
      value: stats?.pendingApprovals || 0, 
      icon: '⏰', 
      color: '#f39c12',
      bg: '#f39c1215',
      change: '+3%'
    },
    { 
      title: 'Approved Replies', 
      value: stats?.approvedReplies || 0, 
      icon: '✅', 
      color: '#27ae60',
      bg: '#27ae6015',
      change: '+18%'
    },
    { 
      title: 'AI Accuracy', 
      value: stats?.aiAccuracy || 94, 
      icon: '📈', 
      color: '#9b59b6',
      bg: '#9b59b615',
      change: '+7%',
      suffix: '%'
    }
  ]

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '20px',
      marginBottom: '30px'
    }}>
      {cards.map((card, index) => (
        <div
          key={index}
          style={{
            background: 'white',
            borderRadius: '16px',
            padding: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            border: '1px solid #e5e7eb',
            transition: 'all 0.3s ease',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)'
            e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)'
          }}
        >
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '15px'
          }}>
            <div style={{
              width: '50px',
              height: '50px',
              background: card.bg,
              borderRadius: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px'
            }}>
              {card.icon}
            </div>
            <span style={{
              color: '#27ae60',
                  fontSize: '13px',
              fontWeight: '600',
              background: '#27ae6010',
              padding: '4px 8px',
              borderRadius: '20px'
            }}>
              {card.change}
            </span>
          </div>
          
          <h2 style={{
            fontSize: '32px',
            fontWeight: '700',
            margin: '0 0 5px 0',
            color: '#1f2937'
          }}>
            {card.value}{card.suffix || ''}
          </h2>
          
          <p style={{
            fontSize: '14px',
            color: '#6b7280',
            margin: 0
          }}>
            {card.title}
          </p>
        </div>
      ))}
    </div>
  )
}

export default StatsCards