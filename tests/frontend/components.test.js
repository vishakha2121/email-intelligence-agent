import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import React from 'react'

// Mock components for testing
const IntentBadge = ({ intent }) => {
  const colors = {
    meeting_request: 'purple',
    question: 'blue',
    task_assignment: 'orange'
  }
  return <span data-testid="intent-badge" className={`badge-${colors[intent]}`}>
    {intent}
  </span>
}

describe('IntentBadge Component', () => {
  it('renders meeting request badge', () => {
    render(<IntentBadge intent="meeting_request" />)
    const badge = screen.getByTestId('intent-badge')
    expect(badge).toHaveClass('badge-purple')
    expect(badge.textContent).toBe('meeting_request')
  })

  it('renders question badge', () => {
    render(<IntentBadge intent="question" />)
    const badge = screen.getByTestId('intent-badge')
    expect(badge).toHaveClass('badge-blue')
  })
})

describe('Email List Filtering', () => {
  it('filters emails by intent', () => {
    const emails = [
      { id: 1, intent: 'meeting_request', subject: 'Meeting' },
      { id: 2, intent: 'question', subject: 'Question' }
    ]
    
    const filtered = emails.filter(e => e.intent === 'meeting_request')
    expect(filtered.length).toBe(1)
    expect(filtered[0].subject).toBe('Meeting')
  })
})