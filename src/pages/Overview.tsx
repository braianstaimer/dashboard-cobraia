import { useState } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  Legend,
} from 'recharts'
import type { PieLabelRenderProps } from 'recharts'
import {
  PORTFOLIO_KPIS,
  SEGMENTS,
  AGING_BUCKETS,
  CLIENTS,
  TOP_DEBTORS,
  formatCurrency,
  SEGMENT_COLORS,
} from '@/data/cxc-data'
import type { ClientData } from '@/data/cxc-data'

type SortKey = 'name' | 'totalCxC' | 'totalVencido' | 'pctVencido' | 'segmento'
type SortDir = 'asc' | 'desc'

const segmentLabel: Record<string, string> = {
  NEGRO: 'Negro',
  ROJO: 'Rojo',
  AMARILLO: 'Amarillo',
  VERDE: 'Verde',
  AL_DIA: 'Al Día',
}

function SegmentBadge({ segmento }: { segmento: string }) {
  const bg = SEGMENT_COLORS[segmento] ?? '#94a3b8'
  const isLight = segmento === 'AMARILLO'
  return (
    <span
      className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold"
      style={{ backgroundColor: bg, color: isLight ? '#1a1a2e' : '#fff' }}
    >
      {segmentLabel[segmento] ?? segmento}
    </span>
  )
}

function KpiCard({
  label,
  value,
  subtitle,
  accent,
}: {
  label: string
  value: string | number
  subtitle?: string
  accent?: string
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</p>
      <p className={`text-2xl font-bold mt-1 ${accent ?? 'text-gray-900'}`}>{value}</p>
      {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
    </div>
  )
}

const RADIAN = Math.PI / 180
function renderCustomLabel(props: PieLabelRenderProps) {
  const cx = Number(props.cx ?? 0)
  const cy = Number(props.cy ?? 0)
  const midAngle = Number(props.midAngle ?? 0)
  const innerRadius = Number(props.innerRadius ?? 0)
  const outerRadius = Number(props.outerRadius ?? 0)
  const percent = Number(props.percent ?? 0)
  if (percent < 0.04) return null
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)
  return (
    <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  )
}

export default function Overview() {
  const [sortKey, setSortKey] = useState<SortKey>('totalVencido')
  const [sortDir, setSortDir] = useState<SortDir>('desc')
  const [filter, setFilter] = useState<string>('ALL')

  const kpi = PORTFOLIO_KPIS

  const segmentPieData = SEGMENTS.filter((s) => s.monto > 0).map((s) => ({
    name: s.label,
    value: s.monto,
    color: s.color,
  }))

  const agingData = AGING_BUCKETS.map((b) => ({
    name: b.name,
    monto: b.monto,
    facturas: b.facturas,
    color: b.color,
  }))

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('desc')
    }
  }

  const filteredClients = filter === 'ALL' ? CLIENTS : CLIENTS.filter((c) => c.segmento === filter)

  const sortedClients = [...filteredClients].sort((a, b) => {
    const dir = sortDir === 'asc' ? 1 : -1
    if (sortKey === 'name') return dir * a.name.localeCompare(b.name)
    return dir * ((a[sortKey] as number) - (b[sortKey] as number))
  })

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <span className="text-gray-300 ml-1">&#x25B4;&#x25BE;</span>
    return <span className="ml-1">{sortDir === 'asc' ? '▲' : '▼'}</span>
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Dashboard CxC</h2>
        <p className="text-sm text-gray-500 mt-1">Resumen de Cuentas por Cobrar — Portafolio completo</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <KpiCard label="Total CxC" value={formatCurrency(kpi.totalCxC)} accent="text-primary" />
        <KpiCard
          label="Total Vencido"
          value={formatCurrency(kpi.totalVencido)}
          accent="text-rojo"
          subtitle={`${kpi.pctVencido}% del portafolio`}
        />
        <KpiCard label="% Vencido" value={`${kpi.pctVencido}%`} accent="text-rojo" />
        <KpiCard
          label="Clientes en Mora"
          value={kpi.clientesMora}
          subtitle={`de ${kpi.totalClientes} clientes`}
          accent="text-amarillo"
        />
        <KpiCard label="Clientes al Día" value={kpi.clientesAlDia} accent="text-al-dia" />
        <KpiCard label="Facturas" value={kpi.totalFacturas} />
      </div>

      {/* Charts Row */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Segment Pie Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-4">Distribución por Segmento (Monto)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={segmentPieData}
                cx="50%"
                cy="50%"
                outerRadius={110}
                dataKey="value"
                labelLine={false}
                label={renderCustomLabel}
              >
                {segmentPieData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(val) => [formatCurrency(Number(val)), 'Monto']} />
              <Legend
                formatter={(value) => <span className="text-sm text-gray-700">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Aging Bar Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-4">Antigüedad de Saldos</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={agingData}>
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                formatter={(val, name) => [
                  formatCurrency(Number(val)),
                  name === 'monto' ? 'Monto' : 'Facturas',
                ]}
              />
              <Bar dataKey="monto" radius={[6, 6, 0, 0]}>
                {agingData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Segment Breakdown (Bar) + Clients by Segment */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Clients per segment */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-4">Clientes por Segmento</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={SEGMENTS.map((s) => ({ name: s.label, clientes: s.clientes, color: s.color }))}>
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="clientes" radius={[6, 6, 0, 0]}>
                {SEGMENTS.map((s, i) => (
                  <Cell key={i} fill={s.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Segment summary table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-4">Resumen por Segmento</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-2 font-medium text-gray-500">Segmento</th>
                <th className="text-right py-2 font-medium text-gray-500">Clientes</th>
                <th className="text-right py-2 font-medium text-gray-500">Monto Vencido</th>
                <th className="text-right py-2 font-medium text-gray-500">% del Vencido</th>
              </tr>
            </thead>
            <tbody>
              {SEGMENTS.filter((s) => s.monto > 0).map((s) => (
                <tr key={s.name} className="border-b border-gray-50">
                  <td className="py-2">
                    <SegmentBadge segmento={s.name} />
                  </td>
                  <td className="text-right py-2 text-gray-700">{s.clientes}</td>
                  <td className="text-right py-2 font-medium text-gray-900">{formatCurrency(s.monto)}</td>
                  <td className="text-right py-2 text-gray-600">
                    {((s.monto / kpi.totalVencido) * 100).toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Top 10 Debtors */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-sm font-medium text-gray-500 mb-4">Top 10 Deudores</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 font-medium text-gray-500">#</th>
                <th className="text-left py-2 font-medium text-gray-500">Cliente</th>
                <th className="text-left py-2 font-medium text-gray-500">Segmento</th>
                <th className="text-right py-2 font-medium text-gray-500">Total CxC</th>
                <th className="text-right py-2 font-medium text-gray-500">Total Vencido</th>
                <th className="text-right py-2 font-medium text-gray-500">% Vencido</th>
                <th className="text-right py-2 font-medium text-gray-500">Bucket Mayor</th>
              </tr>
            </thead>
            <tbody>
              {TOP_DEBTORS.map((c, i) => (
                <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="py-2.5 text-gray-400 font-mono">{i + 1}</td>
                  <td className="py-2.5 font-medium text-gray-900">{c.name}</td>
                  <td className="py-2.5">
                    <SegmentBadge segmento={c.segmento} />
                  </td>
                  <td className="text-right py-2.5 text-gray-700">{formatCurrency(c.totalCxC)}</td>
                  <td className="text-right py-2.5 font-semibold text-rojo">{formatCurrency(c.totalVencido)}</td>
                  <td className="text-right py-2.5">
                    <span
                      className={`font-medium ${
                        c.pctVencido >= 80
                          ? 'text-rojo'
                          : c.pctVencido >= 40
                            ? 'text-amarillo'
                            : 'text-verde'
                      }`}
                    >
                      {c.pctVencido}%
                    </span>
                  </td>
                  <td className="text-right py-2.5 text-gray-600 text-xs">{c.bucketMasAntiguo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* All Clients Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h3 className="text-sm font-medium text-gray-500">Todos los Clientes ({filteredClients.length})</h3>
          <div className="flex gap-1">
            <button
              onClick={() => setFilter('ALL')}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                filter === 'ALL' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Todos
            </button>
            {SEGMENTS.map((s) => (
              <button
                key={s.name}
                onClick={() => setFilter(s.name)}
                className="px-3 py-1 rounded-full text-xs font-medium transition-colors"
                style={
                  filter === s.name
                    ? { backgroundColor: s.color, color: s.name === 'AMARILLO' ? '#1a1a2e' : '#fff' }
                    : { backgroundColor: '#f3f4f6', color: '#4b5563' }
                }
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <ThSort col="name" label="Cliente" sortKey={sortKey} onClick={handleSort}>
                  <SortIcon col="name" />
                </ThSort>
                <ThSort col="segmento" label="Seg." sortKey={sortKey} onClick={handleSort} align="left">
                  <SortIcon col="segmento" />
                </ThSort>
                <ThSort col="totalCxC" label="Total CxC" sortKey={sortKey} onClick={handleSort}>
                  <SortIcon col="totalCxC" />
                </ThSort>
                <ThSort col="totalVencido" label="Total Vencido" sortKey={sortKey} onClick={handleSort}>
                  <SortIcon col="totalVencido" />
                </ThSort>
                <ThSort col="pctVencido" label="% Vencido" sortKey={sortKey} onClick={handleSort}>
                  <SortIcon col="pctVencido" />
                </ThSort>
                <th className="text-right py-2 font-medium text-gray-500 text-xs">En Fecha</th>
                <th className="text-right py-2 font-medium text-gray-500 text-xs">1-30</th>
                <th className="text-right py-2 font-medium text-gray-500 text-xs">31-60</th>
                <th className="text-right py-2 font-medium text-gray-500 text-xs">61-90</th>
                <th className="text-right py-2 font-medium text-gray-500 text-xs">91-120</th>
                <th className="text-right py-2 font-medium text-gray-500 text-xs">&gt;120</th>
              </tr>
            </thead>
            <tbody>
              {sortedClients.map((c) => (
                <ClientRow key={c.id} client={c} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function ThSort({
  col,
  label,
  sortKey,
  onClick,
  align,
  children,
}: {
  col: SortKey
  label: string
  sortKey: SortKey
  onClick: (key: SortKey) => void
  align?: 'left' | 'right'
  children: React.ReactNode
}) {
  const textAlign = align ?? (col === 'name' || col === 'segmento' ? 'left' : 'right')
  return (
    <th
      className={`py-2 font-medium text-gray-500 text-xs cursor-pointer select-none hover:text-gray-800 ${
        textAlign === 'right' ? 'text-right' : 'text-left'
      } ${sortKey === col ? 'text-primary' : ''}`}
      onClick={() => onClick(col)}
    >
      {label}
      {children}
    </th>
  )
}

function ClientRow({ client: c }: { client: ClientData }) {
  const fmtCell = (v: number) => (v === 0 ? <span className="text-gray-300">—</span> : formatCurrency(v))
  return (
    <tr className="border-b border-gray-50 hover:bg-gray-50/50">
      <td className="py-2 font-medium text-gray-900 whitespace-nowrap">{c.name}</td>
      <td className="py-2">
        <SegmentBadge segmento={c.segmento} />
      </td>
      <td className="text-right py-2 text-gray-700">{formatCurrency(c.totalCxC)}</td>
      <td className="text-right py-2 font-semibold text-rojo">
        {c.totalVencido > 0 ? formatCurrency(c.totalVencido) : <span className="text-gray-300">—</span>}
      </td>
      <td className="text-right py-2">
        <span
          className={`font-medium ${
            c.pctVencido >= 80
              ? 'text-rojo'
              : c.pctVencido >= 40
                ? 'text-amarillo'
                : c.pctVencido > 0
                  ? 'text-verde'
                  : 'text-gray-300'
          }`}
        >
          {c.pctVencido > 0 ? `${c.pctVencido}%` : '—'}
        </span>
      </td>
      <td className="text-right py-2 text-xs text-gray-600">{fmtCell(c.enFecha)}</td>
      <td className="text-right py-2 text-xs text-gray-600">{fmtCell(c.vencido1_30)}</td>
      <td className="text-right py-2 text-xs text-gray-600">{fmtCell(c.vencido31_60)}</td>
      <td className="text-right py-2 text-xs text-gray-600">{fmtCell(c.vencido61_90)}</td>
      <td className="text-right py-2 text-xs text-gray-600">{fmtCell(c.vencido91_120)}</td>
      <td className="text-right py-2 text-xs text-gray-600">{fmtCell(c.masAntiguos)}</td>
    </tr>
  )
}
