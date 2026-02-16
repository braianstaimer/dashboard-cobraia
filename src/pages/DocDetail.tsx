import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router'
import { loadPdfFacts } from '@/data/loaders'
import type { PdfFacts, PdfDocument } from '@/types/pdf-facts'
import EmptyState from '@/components/EmptyState'

export default function DocDetail() {
  const { id } = useParams<{ id: string }>()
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

  const doc: PdfDocument | undefined = facts.documents.find((d) => d.id === id)

  if (!doc) {
    return (
      <EmptyState
        title="Documento no encontrado"
        message={`No se encontró un documento con ID "${id}".`}
      />
    )
  }

  return (
    <div className="space-y-6">
      <Link to="/docs" className="text-primary hover:underline text-sm">
        ← Volver a Documentos
      </Link>

      <div>
        <h2 className="text-2xl font-bold text-gray-900">{doc.title}</h2>
        <p className="text-sm text-gray-500 mt-1">{doc.filename}</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
          <p className="text-2xl font-bold text-gray-900">
            {doc.stats.wordCount.toLocaleString()}
          </p>
          <p className="text-xs text-gray-500">Palabras</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
          <p className="text-2xl font-bold text-gray-900">{doc.signals.dates.length}</p>
          <p className="text-xs text-gray-500">Fechas</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
          <p className="text-2xl font-bold text-gray-900">{doc.signals.amounts.length}</p>
          <p className="text-xs text-gray-500">Montos</p>
        </div>
      </div>

      {doc.signals.amounts.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-3">Montos Detectados</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-400 border-b">
                  <th className="pb-2 pr-4">Original</th>
                  <th className="pb-2 pr-4">Valor</th>
                  <th className="pb-2">Moneda</th>
                </tr>
              </thead>
              <tbody>
                {doc.signals.amounts.slice(0, 30).map((a, i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="py-2 pr-4 text-gray-600">{a.raw}</td>
                    <td className="py-2 pr-4 font-mono">
                      ${a.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="py-2 text-gray-500">{a.currency}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {doc.signals.dates.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-3">Fechas Detectadas</h3>
          <div className="flex flex-wrap gap-2">
            {doc.signals.dates.slice(0, 30).map((d, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
              >
                {d.iso}
              </span>
            ))}
          </div>
        </div>
      )}

      {doc.signals.keywords.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-3">Palabras Clave</h3>
          <div className="flex flex-wrap gap-2">
            {doc.signals.keywords.map((kw) => (
              <span
                key={kw}
                className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full font-medium"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-sm font-medium text-gray-500 mb-3">Vista Previa del Texto</h3>
        <pre className="text-xs text-gray-600 whitespace-pre-wrap max-h-96 overflow-y-auto bg-gray-50 p-4 rounded-lg">
          {doc.textPreview}
        </pre>
      </div>
    </div>
  )
}
