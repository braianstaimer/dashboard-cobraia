import type { PdfFacts } from '@/types/pdf-facts'

export async function loadPdfFacts(): Promise<PdfFacts | null> {
  try {
    const mod = await import(/* @vite-ignore */ './generated/pdf_facts.json')
    return mod.default as PdfFacts
  } catch {
    return null
  }
}

export async function loadBasePrompt(): Promise<string | null> {
  try {
    const mod = await import(/* @vite-ignore */ './generated/base_prompt.txt?raw')
    return mod.default
  } catch {
    return null
  }
}
