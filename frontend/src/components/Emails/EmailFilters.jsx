import React from 'react'

const INTENTS = [
  { value: '', label: 'All Intents' },
  { value: 'meeting_request', label: 'Meeting Request' },
  { value: 'question', label: 'Question' },
  { value: 'task_assignment', label: 'Task Assignment' },
  { value: 'information_request', label: 'Information Request' },
  { value: 'spam', label: 'Spam' },
  { value: 'other', label: 'Other' }
]

const STATUSES = [
  { value: '', label: 'All Status' },
  { value: 'new', label: 'New' },
  { value: 'processed', label: 'Processed' },
  { value: 'ignored', label: 'Ignored' }
]

const EmailFilters = ({ filters, setFilters }) => {
  const handleIntentChange = (e) => {
    setFilters({ ...filters, intent: e.target.value })
  }

  const handleStatusChange = (e) => {
    setFilters({ ...filters, status: e.target.value })
  }

  const handleClearFilters = () => {
    setFilters({ intent: '', status: '' })
  }

  const hasActiveFilters = filters.intent !== '' || filters.status !== ''

  return (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: '16px',
      marginBottom: '20px',
      border: '1px solid #e5e7eb',
      display: 'flex',
      gap: '15px',
      alignItems: 'center',
      flexWrap: 'wrap'
    }}>
      <div style={{ flex: 1, minWidth: '150px' }}>
        <label style={{
          fontSize: '12px',
          color: '#6b7280',
          display: 'block',
          marginBottom: '5px'
        }}>
          Intent
        </label>
        <select
          value={filters.intent}
          onChange={handleIntentChange}
          style={{
            width: '100%',
            padding: '8px 12px',
            border: '1px solid #e5e7eb',
            borderRadius: '10px',
            fontSize: '13px',
            background: 'white',
            cursor: 'pointer'
          }}
        >
          {INTENTS.map(intent => (
            <option key={intent.value} value={intent.value}>
              {intent.label}
            </option>
          ))}
        </select>
      </div>
      
      <div style={{ flex: 1, minWidth: '150px' }}>
        <label style={{
          fontSize: '12px',
          color: '#6b7280',
          display: 'block',
          marginBottom: '5px'
        }}>
          Status
        </label>
        <select
          value={filters.status}
          onChange={handleStatusChange}
          style={{
            width: '100%',
            padding: '8px 12px',
            border: '1px solid #e5e7eb',
            borderRadius: '10px',
            fontSize: '13px',
            background: 'white',
            cursor: 'pointer'
          }}
        >
          {STATUSES.map(status => (
            <option key={status.value} value={status.value}>
              {status.label}
            </option>
          ))}
        </select>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'flex-end' }}>
        {hasActiveFilters && (
          <button
            onClick={handleClearFilters}
            style={{
              padding: '8px 16px',
              background: '#ef4444',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontSize: '13px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '5px'
            }}
          >
            <span>🗑️</span>
            Clear Filters
          </button>
        )}
      </div>
    </div>
  )
}

export default EmailFilters