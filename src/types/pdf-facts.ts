export interface DetectedDate {
  raw: string
  iso: string
  source: string
}

export interface DetectedAmount {
  raw: string
  value: number
  currency: string
  source: string
}

export interface DocSignals {
  dates: DetectedDate[]
  amounts: DetectedAmount[]
  keywords: string[]
}

export interface DocStats {
  wordCount: number
  charCount: number
  lineCount: number
}

export interface PdfDocument {
  id: string
  filename: string
  title: string
  textPreview: string
  stats: DocStats
  signals: DocSignals
}

export interface GlobalFacts {
  totalDocuments: number
  totalWords: number
  totalDates: number
  totalAmounts: number
  allKeywords: string[]
  allDates: DetectedDate[]
  allAmounts: DetectedAmount[]
}

export interface PdfFacts {
  generatedAt: string
  documents: PdfDocument[]
  global: GlobalFacts
}
