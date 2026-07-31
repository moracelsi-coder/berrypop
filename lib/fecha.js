const MESES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
]

// '2026-07-30'  ->  '30 de julio de 2026'
export function formatearFecha(iso) {
  if (!iso) return ''
  const [año, mes, dia] = String(iso).split('-').map(Number)
  if (!año || !mes || !dia) return String(iso)
  return `${dia} de ${MESES[mes - 1]} de ${año}`
}
