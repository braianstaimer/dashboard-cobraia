import type { DetectedDate, DetectedAmount } from '../src/types/pdf-facts.ts'

const STOPWORDS = new Set([
  // Spanish
  'de', 'la', 'el', 'en', 'y', 'a', 'los', 'del', 'las', 'un', 'por', 'con',
  'una', 'su', 'para', 'es', 'al', 'lo', 'como', 'más', 'pero', 'sus', 'le',
  'ya', 'o', 'fue', 'este', 'ha', 'si', 'porque', 'esta', 'son', 'entre',
  'está', 'cuando', 'muy', 'sin', 'sobre', 'ser', 'también', 'me', 'hasta',
  'hay', 'donde', 'han', 'quien', 'están', 'estado', 'desde', 'todo', 'nos',
  'durante', 'todos', 'uno', 'les', 'ni', 'contra', 'otros', 'ese', 'eso',
  'ante', 'ellos', 'e', 'esto', 'mí', 'antes', 'algunos', 'qué', 'unos',
  'yo', 'otro', 'otras', 'otra', 'él', 'tanto', 'esa', 'estos', 'mucho',
  'quienes', 'nada', 'muchos', 'cual', 'poco', 'ella', 'vez', 'se', 'no',
  'que', 'cada', 'dia', 'días', 'mes', 'año', 'fecha', 'total', 'cliente',
  // English
  'the', 'be', 'to', 'of', 'and', 'in', 'that', 'have', 'it', 'for', 'not',
  'on', 'with', 'he', 'as', 'you', 'do', 'at', 'this', 'but', 'his', 'by',
  'from', 'they', 'we', 'say', 'her', 'she', 'or', 'an', 'will', 'my', 'all',
  'would', 'there', 'their', 'what', 'so', 'up', 'out', 'if', 'about', 'who',
  'get', 'which', 'go', 'me', 'when', 'can', 'no', 'just', 'him', 'its',
])

export function normalizeText(raw: string): string {
  return raw.replace(/\s+/g, ' ').trim().slice(0, 120_000)
}

export function extractDates(text: string): DetectedDate[] {
  const results: DetectedDate[] = []
  const seen = new Set<string>()

  // DD/MM/YYYY
  const dmyRegex = /(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})/g
  let match: RegExpExecArray | null
  while ((match = dmyRegex.exec(text)) !== null) {
    const [raw, d, m, y] = match
    const iso = `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`
    if (!seen.has(iso)) {
      seen.add(iso)
      results.push({ raw, iso, source: 'regex-dmy' })
    }
  }

  // YYYY-MM-DD
  const ymdRegex = /(\d{4})-(\d{2})-(\d{2})/g
  while ((match = ymdRegex.exec(text)) !== null) {
    const [raw, y, m, d] = match
    const iso = `${y}-${m}-${d}`
    if (!seen.has(iso)) {
      seen.add(iso)
      results.push({ raw, iso, source: 'regex-ymd' })
    }
  }

  return results
}

export function extractAmounts(text: string): DetectedAmount[] {
  const results: DetectedAmount[] = []
  const seen = new Set<string>()

  // Match Q or $ amounts with comma thousands and decimal point
  const amountRegex = /([Q$])\s*([\d,]+(?:\.\d{1,2})?)/g
  let match: RegExpExecArray | null
  while ((match = amountRegex.exec(text)) !== null) {
    const [raw, symbol, numStr] = match
    const value = parseFloat(numStr.replace(/,/g, ''))
    if (isNaN(value) || value === 0) continue
    const key = `${symbol}${value}`
    if (!seen.has(key)) {
      seen.add(key)
      results.push({
        raw,
        value,
        currency: symbol === 'Q' ? 'GTQ' : 'USD',
        source: 'regex-amount',
      })
    }
  }

  return results
}

export function extractKeywords(text: string): string[] {
  const words = text
    .toLowerCase()
    .replace(/[^a-záéíóúüñ\s]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 3 && !STOPWORDS.has(w))

  const freq = new Map<string, number>()
  for (const w of words) {
    freq.set(w, (freq.get(w) ?? 0) + 1)
  }

  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([word]) => word)
}

export function generateId(filename: string): string {
  return filename
    .replace(/\.pdf$/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}
