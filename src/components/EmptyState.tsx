interface EmptyStateProps {
  title?: string
  message?: string
}

export default function EmptyState({
  title = 'Sin datos generados',
  message = 'Ejecuta npm run ingest:pdf para procesar los documentos PDF.',
}: EmptyStateProps) {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center bg-white rounded-2xl shadow-sm border border-gray-200 p-12 max-w-md">
        <div className="text-5xl mb-4">📄</div>
        <h2 className="text-xl font-semibold text-gray-800 mb-2">{title}</h2>
        <p className="text-gray-500 text-sm">{message}</p>
        <code className="mt-4 inline-block bg-gray-100 text-sm px-4 py-2 rounded-lg text-gray-700">
          npm run ingest:pdf
        </code>
      </div>
    </div>
  )
}
