import { useEffect, useState } from 'react'
import { loadBasePrompt, loadPdfFacts } from '@/data/loaders'
import type { PdfFacts } from '@/types/pdf-facts'
import CopyButton from '@/components/CopyButton'
import EmptyState from '@/components/EmptyState'

export default function Prompt() {
  const [prompt, setPrompt] = useState<string | null>(null)
  const [facts, setFacts] = useState<PdfFacts | null>(null)
  const [showFacts, setShowFacts] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([loadBasePrompt(), loadPdfFacts()]).then(([p, f]) => {
      setPrompt(p)
      setFacts(f)
      setLoading(false)
    })
  }, [])

  if (loading) return <p className="text-gray-400 text-center py-12">Cargando...</p>
  if (!prompt) return <EmptyState />

  const handleDownload = () => {
    const blob = new Blob([prompt], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'base_prompt.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Prompt Base</h2>
        <div className="flex gap-2">
          <CopyButton text={prompt} />
          <button
            onClick={handleDownload}
            className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors"
          >
            Descargar .txt
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <pre className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
          {prompt}
        </pre>
      </div>

      {facts && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <button
            onClick={() => setShowFacts(!showFacts)}
            className="w-full flex items-center justify-between p-6 text-left"
          >
            <h3 className="text-sm font-medium text-gray-500">
              pdf_facts.json
            </h3>
            <span className="text-gray-400 text-sm">
              {showFacts ? '▲ Ocultar' : '▼ Mostrar'}
            </span>
          </button>
          {showFacts && (
            <div className="px-6 pb-6">
              <pre className="text-xs text-gray-600 bg-gray-50 p-4 rounded-lg overflow-x-auto max-h-96 overflow-y-auto">
                {JSON.stringify(facts, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
