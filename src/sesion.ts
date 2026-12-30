import { createClient } from '@supabase/supabase-js'
import type { SupabaseClient } from '@supabase/supabase-js'
import type { Profesional } from './tipos.ts'

/** El boceto que se manda a la clínica no pide clave ni se conecta con Supabase. */
export const esBoceto = import.meta.env.MODE === 'boceto'

const url: string | undefined = import.meta.env.VITE_SUPABASE_URL
const clave: string | undefined = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
export const faltaConfigurar = !url || !clave

const CLAVE_DE_SESION = 'historia-clinica-sesion'

export type Ingreso = { profesional: Profesional } | { error: string }

const sinConexion = 'No se pudo conectar. Revisá internet y probá de nuevo.'
const sinActivar = 'Tu usuario todavía no está activado. Pedile a quien administra el sistema que lo active.'

let cliente: SupabaseClient | undefined

function supabase(): SupabaseClient {
  if (!url || !clave) throw new Error('Faltan los accesos a Supabase en .env.local')
  // La computadora es compartida: la sesión dura lo que dura la pestaña abierta.
  cliente ??= createClient(url, clave, { auth: { storage: window.sessionStorage, storageKey: CLAVE_DE_SESION } })
  return cliente
}

async function buscarProfesional(id: string): Promise<Ingreso> {
  // Un usuario sin activar no recibe un error: la base le devuelve cero filas.
  const { data, error } = await supabase().from('profesionales').select('id, nombre').eq('id', id).maybeSingle<Profesional>()
  if (error) return { error: sinConexion }
  return data ? { profesional: data } : { error: sinActivar }
}

export async function ingresar(correo: string, contrasena: string): Promise<Ingreso> {
  // Si el cierre anterior sigue en curso, borraría la sesión que se está abriendo.
  await cierre.catch(() => undefined)
  const { data, error } = await supabase().auth.signInWithPassword({ email: correo, password: contrasena })
  if (error) {
    if (error.code === 'invalid_credentials') return { error: 'El correo o la clave no coinciden.' }
    if (error.code === 'email_not_confirmed') return { error: 'Falta confirmar el correo de este usuario.' }
    if (error.status === 429) return { error: 'Hubo demasiados intentos. Esperá unos minutos y probá de nuevo.' }
    return { error: sinConexion }
  }
  const ingreso = await buscarProfesional(data.user.id)
  if ('error' in ingreso) await cerrarSesion()
  return ingreso
}

/** Devuelve al profesional si la pestaña se recargó con la sesión abierta. */
export async function recuperarSesion(): Promise<Profesional | undefined> {
  const { data } = await supabase().auth.getSession()
  if (!data.session) return undefined
  const ingreso = await buscarProfesional(data.session.user.id)
  if ('profesional' in ingreso) return ingreso.profesional
  await cerrarSesion()
  return undefined
}

let cierre: Promise<void> = Promise.resolve()

export function cerrarSesion(): Promise<void> {
  cierre = cerrar()
  return cierre
}

async function cerrar(): Promise<void> {
  try {
    await supabase().auth.signOut({ scope: 'local' })
  } finally {
    // Sin internet, Supabase puede dejar la sesión guardada.
    window.sessionStorage.removeItem(CLAVE_DE_SESION)
  }
}
