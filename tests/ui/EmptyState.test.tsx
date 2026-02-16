import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import EmptyState from '../../src/components/EmptyState'

describe('EmptyState', () => {
  it('renders default message', () => {
    render(<EmptyState />)
    expect(screen.getByText('Sin datos generados')).toBeInTheDocument()
    expect(screen.getAllByText(/npm run ingest:pdf/).length).toBeGreaterThan(0)
  })

  it('renders custom title and message', () => {
    render(<EmptyState title="Custom Title" message="Custom message" />)
    expect(screen.getByText('Custom Title')).toBeInTheDocument()
    expect(screen.getByText('Custom message')).toBeInTheDocument()
  })
})
