import { describe, it, expect } from 'vitest'
import {
  normalizeText,
  extractDates,
  extractAmounts,
  extractKeywords,
  generateId,
} from '../scripts/utils'

describe('normalizeText', () => {
  it('collapses whitespace and trims', () => {
    expect(normalizeText('  hello   world  \n\n foo  ')).toBe('hello world foo')
  })

  it('limits to 120k chars', () => {
    const long = 'a'.repeat(200_000)
    expect(normalizeText(long).length).toBe(120_000)
  })
})

describe('extractDates', () => {
  it('extracts DD/MM/YYYY dates', () => {
    const dates = extractDates('Factura del 15/03/2024 y otra del 01/12/2023')
    expect(dates).toHaveLength(2)
    expect(dates[0].iso).toBe('2024-03-15')
    expect(dates[1].iso).toBe('2023-12-01')
  })

  it('extracts YYYY-MM-DD dates', () => {
    const dates = extractDates('Date: 2024-06-15')
    expect(dates).toHaveLength(1)
    expect(dates[0].iso).toBe('2024-06-15')
  })

  it('deduplicates dates', () => {
    const dates = extractDates('15/03/2024 and 2024-03-15')
    expect(dates).toHaveLength(1)
  })
})

describe('extractAmounts', () => {
  it('extracts Q amounts', () => {
    const amounts = extractAmounts('Total: Q1,234.56 y Q500.00')
    expect(amounts).toHaveLength(2)
    expect(amounts[0].value).toBe(1234.56)
    expect(amounts[0].currency).toBe('GTQ')
  })

  it('extracts $ amounts', () => {
    const amounts = extractAmounts('Pago de $50,000.00')
    expect(amounts).toHaveLength(1)
    expect(amounts[0].value).toBe(50000)
    expect(amounts[0].currency).toBe('USD')
  })

  it('skips zero amounts', () => {
    const amounts = extractAmounts('Q0.00 and $0')
    expect(amounts).toHaveLength(0)
  })
})

describe('extractKeywords', () => {
  it('returns top frequent words excluding stopwords', () => {
    const text = 'cobranza cobranza cobranza factura factura pago de la en el'
    const kws = extractKeywords(text)
    expect(kws[0]).toBe('cobranza')
    expect(kws[1]).toBe('factura')
    expect(kws[2]).toBe('pago')
  })

  it('excludes short words', () => {
    const kws = extractKeywords('si no un de la el')
    expect(kws).toHaveLength(0)
  })
})

describe('generateId', () => {
  it('generates a slug from filename', () => {
    expect(generateId('CxC_Yalutec_CobraIA - Dashboard.pdf')).toBe(
      'cxc-yalutec-cobraia-dashboard',
    )
  })
})
