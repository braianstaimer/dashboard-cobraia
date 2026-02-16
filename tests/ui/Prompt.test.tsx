import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import Prompt from '../../src/pages/Prompt'

vi.mock('../../src/data/loaders', () => ({
  loadBasePrompt: vi.fn().mockResolvedValue('# Prompt Base - CobraIA Dashboard\nContenido del prompt'),
  loadPdfFacts: vi.fn().mockResolvedValue({
    generatedAt: '2024-01-01',
    documents: [],
    global: {
      totalDocuments: 0,
      totalWords: 0,
      totalDates: 0,
      totalAmounts: 0,
      allKeywords: [],
      allDates: [],
      allAmounts: [],
    },
  }),
}))

describe('Prompt page', () => {
  it('renders prompt text and copy button', async () => {
    render(
      <MemoryRouter>
        <Prompt />
      </MemoryRouter>,
    )

    expect(await screen.findByText(/Contenido del prompt/)).toBeInTheDocument()
    expect(screen.getByText('Copiar')).toBeInTheDocument()
    expect(screen.getByText('Descargar .txt')).toBeInTheDocument()
  })

  it('shows pdf_facts.json toggle', async () => {
    render(
      <MemoryRouter>
        <Prompt />
      </MemoryRouter>,
    )

    expect(await screen.findByText('pdf_facts.json')).toBeInTheDocument()
  })
})
