import { LockKeyhole } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Boton } from '../componentes/ui.tsx'
import { faltaConfigurar, ingresar, recuperarSesion } from '../sesion.ts'
import type { Profesional } from '../tipos.ts'

const clasesCampo =
  'h-12 w-full rounded-xl border border-line bg-white px-3 text-base text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30'

export function Ingreso({
  hayBorrador,
  recuperar,
  onEntrar,
}: {
  hayBorrador: boolean
  /** Solo al abrir la página. Después de un bloqueo siempre se pide la clave. */
  recuperar: boolean
  onEntrar: (profesional: Profesional) => void
}) {
  const [esperando, setEsperando] = useState(recuperar && !faltaConfigurar)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!recuperar || faltaConfigurar) return
    let vigente = true
    recuperarSesion()
      .catch(() => undefined)
      .then((profesional) => {
        if (!vigente) return
        if (profesional) onEntrar(profesional)
        else setEsperando(false)
      })
    return () => {
      vigente = false
    }
    // Se intenta una sola vez, al abrir la página.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const enviar = async (datos: FormData) => {
    setEsperando(true)
    setError('')
    const ingreso = await ingresar(String(datos.get('correo')).trim(), String(datos.get('clave'))).catch(() => ({
      error: 'No se pudo conectar. Revisá internet y probá de nuevo.',
    }))
    if ('profesional' in ingreso) {
      onEntrar(ingreso.profesional)
      return
    }
    setError(ingreso.error)
    setEsperando(false)
  }

  return (
    <main className="on-dark grid min-h-dvh place-items-center bg-institucional p-4 text-white">
      <div className="w-full max-w-md">
        <LockKeyhole className="size-10 text-amarillo" aria-hidden />
        <h1 className="mt-4 text-[2.4rem] font-extrabold leading-tight tracking-[-0.02em]">Historia clínica veterinaria</h1>
        {hayBorrador && <p className="mt-3 font-semibold">Hay una carga sin terminar. La vas a encontrar como quedó.</p>}
        {faltaConfigurar ? (
          <p role="alert" className="mt-6 rounded-2xl bg-white p-5 text-ink">
            Faltan los accesos a Supabase. Copiá <code>.env.example</code> como <code>.env.local</code>, completá los valores y reiniciá{' '}
            <code>npm run dev</code>.
          </p>
        ) : (
          <form
            className="mt-6 space-y-4 rounded-[1.6rem] bg-white p-5 text-ink shadow-lift sm:p-7"
            onSubmit={(evento) => {
              evento.preventDefault()
              if (!esperando) void enviar(new FormData(evento.currentTarget))
            }}
          >
            <label className="grid gap-1">
              <span className="text-sm font-bold">Correo</span>
              <input name="correo" type="email" required autoComplete="off" className={clasesCampo} />
            </label>
            <label className="grid gap-1">
              <span className="text-sm font-bold">Clave</span>
              <input name="clave" type="password" required autoComplete="off" className={clasesCampo} />
            </label>
            {error && (
              <p role="alert" className="rounded-2xl bg-pendiente-bg px-4 py-3 font-bold text-pendiente">
                {error}
              </p>
            )}
            <Boton variante="principal" tipo="submit" deshabilitado={esperando}>
              {esperando ? 'Un momento…' : 'Entrar'}
            </Boton>
            <p className="text-sm text-ink-soft">Si no tenés usuario u olvidaste la clave, pedísela a quien administra el sistema.</p>
          </form>
        )}
      </div>
    </main>
  )
}
