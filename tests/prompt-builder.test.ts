import { describe, it, expect } from 'vitest'
import { buildPrompt } from '../scripts/prompt-builder'
import type { PdfFacts } from '../src/types/pdf-facts'

const mockFacts: PdfFacts = {
  generatedAt: '2024-01-15T10:00:00.000Z',
  documents: [],
  global: {
    totalDocuments: 4,
    totalWords: 25000,
    totalDates: 120,
    totalAmounts: 85,
    allKeywords: ['cobranza', 'factura', 'pago', 'vencida', 'mora'],
    allDates: [
      { raw: '01/01/2024', iso: '2024-01-01', source: 'regex-dmy' },
      { raw: '31/12/2024', iso: '2024-12-31', source: 'regex-dmy' },
    ],
    allAmounts: [
      { raw: '$1,000.00', value: 1000, currency: 'USD', source: 'regex-amount' },
      { raw: '$500.00', value: 500, currency: 'USD', source: 'regex-amount' },
    ],
  },
}

describe('buildPrompt', () => {
  const prompt = buildPrompt(mockFacts)

  it('contains all required sections', () => {
    expect(prompt).toContain('## 1. Contexto')
    expect(prompt).toContain('## 2. Datos del Portafolio')
    expect(prompt).toContain('## 3. Segmentos de Riesgo')
    expect(prompt).toContain('## 4. Objetivo')
    expect(prompt).toContain('## 5. Requisitos')
    expect(prompt).toContain('## 6. Restricciones')
    expect(prompt).toContain('## 7. Formato de Salida')
    expect(prompt).toContain('## 8. Ejemplos')
  })

  it('uses USD currency', () => {
    expect(prompt).toContain('$')
    expect(prompt).toContain('USD')
    expect(prompt).toContain('dólares estadounidenses')
  })

  it('interpolates real facts', () => {
    expect(prompt).toContain('4')
    expect(prompt).toContain('120')
    expect(prompt).toContain('85')
    expect(prompt).toContain('cobranza')
  })

  it('includes cobranza-related content', () => {
    expect(prompt).toContain('cobranza')
    expect(prompt).toContain('Yalutec')
    expect(prompt).toContain('cuentas por cobrar')
  })
})
