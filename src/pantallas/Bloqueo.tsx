import { ChevronRight, LockKeyhole } from 'lucide-react'
import type { Profesional } from '../tipos.ts'

export function Bloqueo({
  profesionales,
  hayBorrador,
  onEntrar,
}: {
  profesionales: Profesional[]
  hayBorrador: boolean
  onEntrar: (profesional: Profesional) => void
}) {
  return (
    <main className="on-dark grid min-h-dvh place-items-center bg-institucional p-4 text-white">
      <div className="w-full max-w-md">
        <LockKeyhole className="size-10 text-amarillo" aria-hidden />
        <h1 className="mt-4 text-[2.4rem] font-extrabold leading-tight tracking-[-0.02em]">¿Quién va a usar el sistema?</h1>
        {hayBorrador && <p className="mt-3 font-semibold">Hay una carga sin terminar. La vas a encontrar como quedó.</p>}
        <ul className="mt-6 space-y-3">
          {profesionales.map((profesional) => (
            <li key={profesional.id}>
              <button
                type="button"
                onClick={() => onEntrar(profesional)}
                className="flex min-h-16 w-full cursor-pointer items-center justify-between rounded-2xl bg-white px-5 text-lg font-bold text-ink transition hover:bg-tono-azul"
              >
                {profesional.nombre}
                <ChevronRight className="size-5 text-primary" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-white/85">En el sistema real, cada profesional entra con su clave. Este boceto no la pide.</p>
      </div>
    </main>
  )
}
