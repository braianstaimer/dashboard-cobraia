import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { loadPdfFacts } from '@/data/loaders'
import type { PdfFacts } from '@/types/pdf-facts'
import EmptyState from '@/components/EmptyState'

export default function DocsList() {
  const [facts, setFacts] = useState<PdfFacts | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadPdfFacts().then((data) => {
      setFacts(data)
      setLoading(false)
    })
  }, [])

  if (loading) return <p className="text-gray-400 text-center py-12">Cargando...</p>
  if (!facts) return <EmptyState />

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Documentos</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {facts.documents.map((doc) => (
          <Link
            key={doc.id}
            to={`/docs/${doc.id}`}
            className="block bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-primary/30 transition-all"
          >
            <h3 className="font-semibold text-gray-900 mb-1">{doc.title}</h3>
            <p className="text-sm text-gray-500 mb-3">{doc.filename}</p>
            <div className="flex gap-4 text-xs text-gray-400">
              <span>{doc.stats.wordCount.toLocaleString()} palabras</span>
              <span>{doc.signals.dates.length} fechas</span>
              <span>{doc.signals.amounts.length} montos</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
