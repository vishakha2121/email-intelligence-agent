import React, { useState, useEffect } from 'react'
import EmailCard from './EmailCard'
import EmailFilters from './EmailFilters'

const EmailList = ({ emails, loading, onRefresh }) => {
  const [filteredEmails, setFilteredEmails] = useState([])
  const [filters, setFilters] = useState({ intent: '', status: '' })

  useEffect(() => {
    let filtered = [...emails]
    if (filters.intent) {
      filtered = filtered.filter(e => e.intent === filters.intent)
    }
    if (filters.status) {
      filtered = filtered.filter(e => e.status === filters.status)
    }
    setFilteredEmails(filtered)
  }, [emails, filters])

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
        <p>Loading emails...</p>
      </div>
    )
  }

  return (
    <div>
      <EmailFilters filters={filters} setFilters={setFilters} />
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filteredEmails.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '60px',
            background: 'white',
            borderRadius: '16px',
            border: '1px solid #e5e7eb'
          }}>
            <span style={{ fontSize: '48px', display: 'block', marginBottom: '10px' }}>📭</span>
            <p style={{ color: '#6b7280', margin: 0 }}>No emails found</p>
            <p style={{ fontSize: '12px', color: '#9ca3af', marginTop: '5px' }}>
              Try changing your filters or fetch new emails
            </p>
          </div>
        ) : (
          filteredEmails.map((email) => (
            <EmailCard 
              key={email.id} 
              email={email} 
              onRefresh={onRefresh} 
            />
          ))
        )}
      </div>
    </div>
  )
}

export default EmailList