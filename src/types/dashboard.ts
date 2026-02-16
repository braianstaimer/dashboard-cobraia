export type Segment = 'NEGRO' | 'ROJO' | 'AMARILLO' | 'VERDE' | 'AL_DIA'

export interface SegmentInfo {
  name: Segment
  label: string
  color: string
  clients: number
  amount: number
}

export interface KpiData {
  label: string
  value: string | number
  subtitle?: string
}

export const SEGMENTS: SegmentInfo[] = [
  { name: 'NEGRO', label: 'Negro', color: '#1a1a2e', clients: 14, amount: 241046.34 },
  { name: 'ROJO', label: 'Rojo', color: '#e63946', clients: 3, amount: 143437.93 },
  { name: 'AMARILLO', label: 'Amarillo', color: '#f4a261', clients: 2, amount: 9297.1 },
  { name: 'VERDE', label: 'Verde', color: '#2a9d8f', clients: 7, amount: 31707.72 },
  { name: 'AL_DIA', label: 'Al Día', color: '#3b82f6', clients: 17, amount: 0 },
]
