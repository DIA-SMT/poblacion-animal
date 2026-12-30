import { ArrowLeft, Check } from 'lucide-react'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { Boton, Tarjeta, Titulo } from './ui.tsx'

export function Formulario({
  titulo,
  bajada,
  guardar,
  firma,
  onGuardar,
  onCancelar,
  children,
}: {
  titulo: string
  bajada?: ReactNode
  guardar: string
  firma: string
  onGuardar: (datos: FormData) => void
  onCancelar: () => void
  children: ReactNode
}) {
  const [modificado, setModificado] = useState(false)
  const [confirmando, setConfirmando] = useState(false)
  const [error, setError] = useState('')

  return (
    <form
      className="mx-auto max-w-4xl"
      onChange={() => {
        setModificado(true)
        setError('')
      }}
      onSubmit={(evento) => {
        evento.preventDefault()
        const datos = new FormData(evento.currentTarget)
        // El navegador acepta espacios en un campo obligatorio; acá no alcanzan.
        const vacio = [...evento.currentTarget.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[required]')].find(
          (campo) => !campo.value.trim(),
        )
        if (vacio) {
          setError('Falta completar un campo obligatorio.')
          vacio.focus()
          return
        }
        onGuardar(datos)
      }}
    >
      <button
        type="button"
        onClick={() => (modificado ? setConfirmando(true) : onCancelar())}
        className="mb-4 inline-flex min-h-11 cursor-pointer items-center gap-2 font-bold text-primary hover:underline"
      >
        <ArrowLeft className="size-5" aria-hidden /> Volver sin guardar
      </button>
      {confirmando && (
        <div role="alert" className="mb-4 flex flex-wrap items-center gap-3 rounded-2xl bg-pendiente-bg p-4 text-pendiente">
          <p className="mr-auto font-bold">Si volvés, se pierde lo que escribiste.</p>
          <Boton onClick={() => setConfirmando(false)}>Seguir escribiendo</Boton>
          <Boton onClick={onCancelar}>Descartar</Boton>
        </div>
      )}
      <Titulo>{titulo}</Titulo>
      {bajada && <div className="mt-3 text-ink-soft">{bajada}</div>}
      <Tarjeta className="mt-6 space-y-8 sm:p-8">
        {children}
        <div className="flex flex-wrap items-center gap-4 border-t border-line pt-5">
          <Boton variante="principal" tipo="submit">
            <Check className="size-5" aria-hidden /> {guardar}
          </Boton>
          <p className="text-sm text-ink-soft">
            Lo guarda <strong className="text-ink">{firma}</strong>
          </p>
          {error && (
            <p role="alert" className="font-bold text-pendiente">
              {error}
            </p>
          )}
        </div>
      </Tarjeta>
    </form>
  )
}
