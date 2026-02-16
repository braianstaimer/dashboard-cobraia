export interface ClientData {
  id: number
  name: string
  enFecha: number
  vencido1_30: number
  vencido31_60: number
  vencido61_90: number
  vencido91_120: number
  masAntiguos: number
  totalCxC: number
  totalVencido: number
  pctVencido: number
  segmento: string
  riskScore: number
  bucketMasAntiguo: string
  activo: boolean
}

export interface InvoiceData {
  id: number
  idFactura: string
  cliente: string
  fechaEmision: string
  monto: number
  bucketAging: string
  vencida: boolean
  diasEstimados: string
}

export interface AgingBucket {
  name: string
  monto: number
  facturas: number
  color: string
}

export interface SegmentData {
  name: string
  label: string
  clientes: number
  monto: number
  color: string
}

export const PORTFOLIO_KPIS = {
  totalCxC: 1_125_565.44,
  totalVencido: 425_489.09,
  pctVencido: 37.8,
  clientesMora: 26,
  clientesAlDia: 17,
  totalClientes: 43,
  totalFacturas: 133,
}

export const SEGMENTS: SegmentData[] = [
  { name: 'NEGRO', label: 'Negro', clientes: 14, monto: 241_046.34, color: '#1a1a2e' },
  { name: 'ROJO', label: 'Rojo', clientes: 3, monto: 143_437.93, color: '#e63946' },
  { name: 'AMARILLO', label: 'Amarillo', clientes: 2, monto: 9_297.10, color: '#f4a261' },
  { name: 'VERDE', label: 'Verde', clientes: 7, monto: 31_707.72, color: '#2a9d8f' },
  { name: 'AL_DIA', label: 'Al Día', clientes: 17, monto: 0, color: '#3b82f6' },
]

export const AGING_BUCKETS: AgingBucket[] = [
  { name: 'En fecha', monto: 700_076.35, facturas: 72, color: '#3b82f6' },
  { name: '1-30', monto: 117_564.53, facturas: 18, color: '#2a9d8f' },
  { name: '31-60', monto: 17_173.08, facturas: 9, color: '#f4a261' },
  { name: '61-90', monto: 74_283.86, facturas: 4, color: '#e63946' },
  { name: '91-120', monto: 2_844.84, facturas: 1, color: '#dc2626' },
  { name: '>120', monto: 213_622.78, facturas: 29, color: '#1a1a2e' },
]

export const CLIENTS: ClientData[] = [
  { id: 1, name: 'Volcano S.A', enFecha: 54996.53, vencido1_30: 632.47, vencido31_60: 174.47, vencido61_90: 0, vencido91_120: 0, masAntiguos: 79310.70, totalCxC: 135114.17, totalVencido: 80117.64, pctVencido: 59.3, segmento: 'NEGRO', riskScore: 62, bucketMasAntiguo: '>120 días', activo: true },
  { id: 2, name: 'Vuelos S.A', enFecha: 0, vencido1_30: 67913.50, vencido31_60: 0, vencido61_90: 4037.50, vencido91_120: 0, masAntiguos: 0, totalCxC: 71951.00, totalVencido: 71951.00, pctVencido: 100, segmento: 'ROJO', riskScore: 45, bucketMasAntiguo: '61-90 días', activo: false },
  { id: 3, name: 'Mojarras S.A', enFecha: 0, vencido1_30: 0, vencido31_60: 0, vencido61_90: 70000, vencido91_120: 0, masAntiguos: 0, totalCxC: 70000, totalVencido: 70000, pctVencido: 100, segmento: 'ROJO', riskScore: 45, bucketMasAntiguo: '61-90 días', activo: false },
  { id: 4, name: 'Blusas S.A', enFecha: 5000, vencido1_30: 2500, vencido31_60: 5000, vencido61_90: 0, vencido91_120: 0, masAntiguos: 51600, totalCxC: 64100, totalVencido: 59100, pctVencido: 92.2, segmento: 'NEGRO', riskScore: 68, bucketMasAntiguo: '>120 días', activo: true },
  { id: 5, name: 'Carros S.A', enFecha: 3025.74, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 57237.30, totalCxC: 60263.04, totalVencido: 57237.30, pctVencido: 95, segmento: 'NEGRO', riskScore: 64, bucketMasAntiguo: '>120 días', activo: true },
  { id: 6, name: 'Colchones S.A', enFecha: 868.29, vencido1_30: 11660, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 12528.29, totalVencido: 11660, pctVencido: 93.1, segmento: 'VERDE', riskScore: 29, bucketMasAntiguo: '1-30 días', activo: true },
  { id: 7, name: 'Aviones S.A', enFecha: 2175.49, vencido1_30: 5247.54, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 4522.25, totalCxC: 11945.28, totalVencido: 9769.79, pctVencido: 81.8, segmento: 'NEGRO', riskScore: 51, bucketMasAntiguo: '>120 días', activo: true },
  { id: 8, name: 'Restaurantes S.A', enFecha: 0, vencido1_30: 0, vencido31_60: 7647, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 7647, totalVencido: 7647, pctVencido: 100, segmento: 'AMARILLO', riskScore: 30, bucketMasAntiguo: '31-60 días', activo: false },
  { id: 9, name: 'Jugos S.A', enFecha: 33859.74, vencido1_30: 2853.13, vencido31_60: 900.12, vencido61_90: 0, vencido91_120: 2844.84, masAntiguos: -53.79, totalCxC: 40404.04, totalVencido: 6544.30, pctVencido: 16.2, segmento: 'NEGRO', riskScore: 28, bucketMasAntiguo: '91-120 días', activo: true },
  { id: 10, name: 'Tiburones S.A', enFecha: 0, vencido1_30: 5200.99, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 1330.60, totalCxC: 6531.59, totalVencido: 6531.59, pctVencido: 100, segmento: 'NEGRO', riskScore: 55, bucketMasAntiguo: '>120 días', activo: false },
  { id: 11, name: 'Motocicletas S.A', enFecha: 0, vencido1_30: 6480, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 6480, totalVencido: 6480, pctVencido: 100, segmento: 'VERDE', riskScore: 25, bucketMasAntiguo: '1-30 días', activo: false },
  { id: 12, name: 'Cuadernos S.A', enFecha: 0, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 6351.73, totalCxC: 6351.73, totalVencido: 6351.73, pctVencido: 100, segmento: 'NEGRO', riskScore: 55, bucketMasAntiguo: '>120 días', activo: false },
  { id: 13, name: 'Panes S.A', enFecha: 7428.97, vencido1_30: 5255.96, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 12684.93, totalVencido: 5255.96, pctVencido: 41.4, segmento: 'VERDE', riskScore: 13, bucketMasAntiguo: '1-30 días', activo: true },
  { id: 14, name: 'Girasoles S.A', enFecha: 10560.70, vencido1_30: 5177, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 15737.70, totalVencido: 5177, pctVencido: 32.9, segmento: 'VERDE', riskScore: 12, bucketMasAntiguo: '1-30 días', activo: true },
  { id: 15, name: 'Correcaminos S.A', enFecha: 7089.04, vencido1_30: 690, vencido31_60: 1380, vencido61_90: 0, vencido91_120: 0, masAntiguos: 2563.18, totalCxC: 11722.22, totalVencido: 4633.18, pctVencido: 39.5, segmento: 'NEGRO', riskScore: 43, bucketMasAntiguo: '>120 días', activo: true },
  { id: 16, name: 'Carreteras S.A', enFecha: 0, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 3750, totalCxC: 3750, totalVencido: 3750, pctVencido: 100, segmento: 'NEGRO', riskScore: 50, bucketMasAntiguo: '>120 días', activo: false },
  { id: 17, name: 'Caminos S.A', enFecha: 11976.81, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 3500, totalCxC: 15476.81, totalVencido: 3500, pctVencido: 22.6, segmento: 'NEGRO', riskScore: 35, bucketMasAntiguo: '>120 días', activo: true },
  { id: 18, name: 'Flores S.A', enFecha: 2735.39, vencido1_30: 2596.93, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 5332.32, totalVencido: 2596.93, pctVencido: 48.7, segmento: 'VERDE', riskScore: 10, bucketMasAntiguo: '1-30 días', activo: true },
  { id: 19, name: 'La fuente S.A', enFecha: 0, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 2007, totalCxC: 2007, totalVencido: 2007, pctVencido: 100, segmento: 'NEGRO', riskScore: 50, bucketMasAntiguo: '>120 días', activo: false },
  { id: 20, name: 'Textiles S.A', enFecha: 3300.20, vencido1_30: 0, vencido31_60: 1650.10, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 4950.30, totalVencido: 1650.10, pctVencido: 33.3, segmento: 'AMARILLO', riskScore: 12, bucketMasAntiguo: '31-60 días', activo: true },
  { id: 21, name: 'Ropas S.A', enFecha: 835.72, vencido1_30: 819.18, vencido31_60: 421.39, vencido61_90: 246.36, vencido91_120: 0, masAntiguos: 0, totalCxC: 2322.65, totalVencido: 1486.93, pctVencido: 64, segmento: 'ROJO', riskScore: 28, bucketMasAntiguo: '61-90 días', activo: true },
  { id: 22, name: 'La bendicion S.A', enFecha: 0, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 798.57, totalCxC: 798.57, totalVencido: 798.57, pctVencido: 100, segmento: 'NEGRO', riskScore: 50, bucketMasAntiguo: '>120 días', activo: false },
  { id: 23, name: 'Mascotas S.A', enFecha: 0, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 701.25, totalCxC: 701.25, totalVencido: 701.25, pctVencido: 100, segmento: 'NEGRO', riskScore: 50, bucketMasAntiguo: '>120 días', activo: false },
  { id: 24, name: 'Peluches S.A', enFecha: 357.60, vencido1_30: 275.88, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 633.48, totalVencido: 275.88, pctVencido: 43.5, segmento: 'VERDE', riskScore: 9, bucketMasAntiguo: '1-30 días', activo: true },
  { id: 25, name: 'Juguetes S.A', enFecha: 260.59, vencido1_30: 261.95, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 522.54, totalVencido: 261.95, pctVencido: 50.1, segmento: 'VERDE', riskScore: 10, bucketMasAntiguo: '1-30 días', activo: true },
  { id: 26, name: 'Transportes S.A', enFecha: 0, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 3.99, totalCxC: 3.99, totalVencido: 3.99, pctVencido: 100, segmento: 'NEGRO', riskScore: 50, bucketMasAntiguo: '>120 días', activo: false },
  { id: 27, name: 'Delfines S.A', enFecha: 681, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 681, totalVencido: 0, pctVencido: 0, segmento: 'AL_DIA', riskScore: 0, bucketMasAntiguo: 'Al día', activo: true },
  { id: 28, name: 'Pescados S.A', enFecha: 4566.75, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 4566.75, totalVencido: 0, pctVencido: 0, segmento: 'AL_DIA', riskScore: 0, bucketMasAntiguo: 'Al día', activo: true },
  { id: 29, name: 'Cangrejos S.A', enFecha: 8498.73, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 8498.73, totalVencido: 0, pctVencido: 0, segmento: 'AL_DIA', riskScore: 0, bucketMasAntiguo: 'Al día', activo: true },
  { id: 30, name: 'Risitos S.A', enFecha: 1578.83, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 1578.83, totalVencido: 0, pctVencido: 0, segmento: 'AL_DIA', riskScore: 0, bucketMasAntiguo: 'Al día', activo: true },
  { id: 31, name: 'Camarones S.A', enFecha: 215223.68, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 215223.68, totalVencido: 0, pctVencido: 0, segmento: 'AL_DIA', riskScore: 0, bucketMasAntiguo: 'Al día', activo: true },
  { id: 32, name: 'Claveles S.A', enFecha: 4500, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 4500, totalVencido: 0, pctVencido: 0, segmento: 'AL_DIA', riskScore: 0, bucketMasAntiguo: 'Al día', activo: true },
  { id: 33, name: 'Mercados S.A', enFecha: 4950, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 4950, totalVencido: 0, pctVencido: 0, segmento: 'AL_DIA', riskScore: 0, bucketMasAntiguo: 'Al día', activo: true },
  { id: 34, name: 'Llantas S.A', enFecha: 6148.40, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 6148.40, totalVencido: 0, pctVencido: 0, segmento: 'AL_DIA', riskScore: 0, bucketMasAntiguo: 'Al día', activo: true },
  { id: 35, name: 'Ferreteras S.A', enFecha: 11244.64, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 11244.64, totalVencido: 0, pctVencido: 0, segmento: 'AL_DIA', riskScore: 0, bucketMasAntiguo: 'Al día', activo: true },
  { id: 36, name: 'Sabanas S.A', enFecha: 1533.57, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 1533.57, totalVencido: 0, pctVencido: 0, segmento: 'AL_DIA', riskScore: 0, bucketMasAntiguo: 'Al día', activo: true },
  { id: 37, name: 'Avicolas S.A', enFecha: 3271.36, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 3271.36, totalVencido: 0, pctVencido: 0, segmento: 'AL_DIA', riskScore: 0, bucketMasAntiguo: 'Al día', activo: true },
  { id: 38, name: 'Chicharrones S.A', enFecha: 36300, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 36300, totalVencido: 0, pctVencido: 0, segmento: 'AL_DIA', riskScore: 0, bucketMasAntiguo: 'Al día', activo: true },
  { id: 39, name: 'Bebidas S.A', enFecha: 21688.59, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 21688.59, totalVencido: 0, pctVencido: 0, segmento: 'AL_DIA', riskScore: 0, bucketMasAntiguo: 'Al día', activo: true },
  { id: 40, name: 'Zapatos S.A', enFecha: 13580.86, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 13580.86, totalVencido: 0, pctVencido: 0, segmento: 'AL_DIA', riskScore: 0, bucketMasAntiguo: 'Al día', activo: true },
  { id: 41, name: 'Relojes S.A', enFecha: 219709.34, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 219709.34, totalVencido: 0, pctVencido: 0, segmento: 'AL_DIA', riskScore: 0, bucketMasAntiguo: 'Al día', activo: true },
  { id: 42, name: 'Limpieza S.A', enFecha: 561.14, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 561.14, totalVencido: 0, pctVencido: 0, segmento: 'AL_DIA', riskScore: 0, bucketMasAntiguo: 'Al día', activo: true },
  { id: 43, name: 'Tickets S.A', enFecha: 1568.65, vencido1_30: 0, vencido31_60: 0, vencido61_90: 0, vencido91_120: 0, masAntiguos: 0, totalCxC: 1568.65, totalVencido: 0, pctVencido: 0, segmento: 'AL_DIA', riskScore: 0, bucketMasAntiguo: 'Al día', activo: true },
]

const fmt = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

export const formatCurrency = fmt

export const TOP_DEBTORS = CLIENTS.filter((c) => c.totalVencido > 0)
  .sort((a, b) => b.totalVencido - a.totalVencido)
  .slice(0, 10)

export const SEGMENT_COLORS: Record<string, string> = {
  NEGRO: '#1a1a2e',
  ROJO: '#e63946',
  AMARILLO: '#f4a261',
  VERDE: '#2a9d8f',
  AL_DIA: '#3b82f6',
}
