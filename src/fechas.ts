export function hace(dias: number, hora = 10, minutos = 0): Date {
  const fecha = new Date()
  fecha.setDate(fecha.getDate() - dias)
  fecha.setHours(hora, minutos, 0, 0)
  return fecha
}

/** Fecha local como AAAA-MM-DD. No usa toISOString porque pasa a UTC y puede cambiar el día. */
export function aDia(fecha: Date): string {
  const mes = String(fecha.getMonth() + 1).padStart(2, '0')
  const dia = String(fecha.getDate()).padStart(2, '0')
  return `${fecha.getFullYear()}-${mes}-${dia}`
}

export function mostrarDia(dia: string): string {
  const [anio, mes, numero] = dia.split('-')
  return `${numero}/${mes}/${anio}`
}

export function mostrarFecha(fecha: Date): string {
  const hora = String(fecha.getHours()).padStart(2, '0')
  const minutos = String(fecha.getMinutes()).padStart(2, '0')
  return `${mostrarDia(aDia(fecha))}, ${hora}:${minutos}`
}
