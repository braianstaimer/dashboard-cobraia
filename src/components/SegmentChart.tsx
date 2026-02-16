import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { SEGMENTS, formatCurrency } from '@/data/cxc-data'

const data = SEGMENTS.map((s) => ({
  name: s.label,
  clientes: s.clientes,
  monto: s.monto,
  color: s.color,
}))

interface SegmentChartProps {
  metric?: 'clientes' | 'monto'
}

export default function SegmentChart({ metric = 'monto' }: SegmentChartProps) {
  const formatter = (val: number) =>
    metric === 'monto' ? formatCurrency(val) : String(val)

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-sm font-medium text-gray-500 mb-4">
        {metric === 'monto' ? 'Monto por Segmento' : 'Clientes por Segmento'}
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} tickFormatter={formatter} />
          <Tooltip formatter={(val) => [formatter(Number(val)), metric === 'monto' ? 'Monto' : 'Clientes']} />
          <Bar dataKey={metric} radius={[6, 6, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
