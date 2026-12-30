/** Lee un campo del formulario. Devuelve undefined si quedó vacío. */
export function leer(datos: FormData, nombre: string): string | undefined {
  const valor = datos.get(nombre)
  return typeof valor === 'string' && valor.trim() ? valor.trim() : undefined
}
