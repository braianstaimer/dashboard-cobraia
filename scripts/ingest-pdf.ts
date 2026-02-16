import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'fs'
import { join, basename, dirname } from 'path'
import { fileURLToPath } from 'url'
// Import lib directly to avoid pdf-parse's test file loading bug
import pdfParse from 'pdf-parse/lib/pdf-parse.js'
import { normalizeText, extractDates, extractAmounts, extractKeywords, generateId } from './utils.ts'
import { buildPrompt } from './prompt-builder.ts'
import type { PdfFacts, PdfDocument, GlobalFacts } from '../src/types/pdf-facts.ts'

const __dirname = dirname(fileURLToPath(import.meta.url))
const PDF_DIR = join(__dirname, '..', 'data', 'pdfs')
const OUT_DIR = join(__dirname, '..', 'src', 'data', 'generated')

async function main() {
  const files = readdirSync(PDF_DIR).filter((f) => f.toLowerCase().endsWith('.pdf'))

  if (files.length === 0) {
    console.error('⚠ No se encontraron PDFs en data/pdfs/. Coloca tus archivos PDF ahí primero.')
    process.exit(1)
  }

  console.log(`📄 Procesando ${files.length} PDF(s)...\n`)

  const documents: PdfDocument[] = []

  for (const file of files) {
    const filePath = join(PDF_DIR, file)
    const buffer = readFileSync(filePath)
    const { text } = await pdfParse(buffer)

    const normalized = normalizeText(text)
    const dates = extractDates(normalized)
    const amounts = extractAmounts(normalized)
    const keywords = extractKeywords(normalized)
    const words = normalized.split(/\s+/)

    const doc: PdfDocument = {
      id: generateId(file),
      filename: file,
      title: basename(file, '.pdf').replace(/[_-]+/g, ' '),
      textPreview: normalized.slice(0, 2000),
      stats: {
        wordCount: words.length,
        charCount: normalized.length,
        lineCount: text.split('\n').length,
      },
      signals: { dates, amounts, keywords },
    }

    documents.push(doc)
    console.log(`  ✔ ${file} — ${words.length} palabras, ${dates.length} fechas, ${amounts.length} montos`)
  }

  const global: GlobalFacts = {
    totalDocuments: documents.length,
    totalWords: documents.reduce((s, d) => s + d.stats.wordCount, 0),
    totalDates: documents.reduce((s, d) => s + d.signals.dates.length, 0),
    totalAmounts: documents.reduce((s, d) => s + d.signals.amounts.length, 0),
    allKeywords: extractKeywords(documents.map((d) => d.textPreview).join(' ')),
    allDates: documents.flatMap((d) => d.signals.dates),
    allAmounts: documents.flatMap((d) => d.signals.amounts),
  }

  const facts: PdfFacts = {
    generatedAt: new Date().toISOString(),
    documents,
    global,
  }

  mkdirSync(OUT_DIR, { recursive: true })

  const jsonPath = join(OUT_DIR, 'pdf_facts.json')
  writeFileSync(jsonPath, JSON.stringify(facts, null, 2), 'utf-8')
  console.log(`\n✅ ${jsonPath}`)

  const promptText = buildPrompt(facts)
  const txtPath = join(OUT_DIR, 'base_prompt.txt')
  writeFileSync(txtPath, promptText, 'utf-8')
  console.log(`✅ ${txtPath}`)

  console.log(`\n🎉 Ingesta completada: ${documents.length} documentos procesados.`)
}

main().catch((err) => {
  console.error('Error durante la ingesta:', err)
  process.exit(1)
})
