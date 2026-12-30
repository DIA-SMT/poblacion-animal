import type { ReactNode } from 'react'

const clases =
  'w-full rounded-xl border border-line bg-white px-3 text-base text-ink placeholder:text-ink-soft/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30'

type Comun = { nombre: string; etiqueta: string; obligatorio?: boolean; ayuda?: string }

function Etiqueta({ etiqueta, obligatorio, ayuda, children }: Omit<Comun, 'nombre'> & { children: ReactNode }) {
  return (
    <label className="grid content-start gap-1">
      <span className="text-sm font-bold">
        {etiqueta}
        {obligatorio && <span className="font-semibold text-ink-soft"> (obligatorio)</span>}
      </span>
      {children}
      {ayuda && <span className="text-sm text-ink-soft">{ayuda}</span>}
    </label>
  )
}

export function Texto({ nombre, tipo = 'text', modo, ...resto }: Comun & { tipo?: string; modo?: 'decimal' | 'numeric' | 'tel' }) {
  return (
    <Etiqueta {...resto}>
      <input name={nombre} type={tipo} inputMode={modo} required={resto.obligatorio} autoComplete="off" className={`h-11 ${clases}`} />
    </Etiqueta>
  )
}

export function TextoLargo({ nombre, ...resto }: Comun) {
  return (
    <Etiqueta {...resto}>
      <textarea name={nombre} rows={3} required={resto.obligatorio} className={`py-2.5 ${clases}`} />
    </Etiqueta>
  )
}

export function Opciones({
  nombre,
  etiqueta,
  opciones,
  valor,
  onCambio,
}: {
  nombre: string
  etiqueta: string
  opciones: readonly string[]
  valor?: string
  onCambio?: (valor: string) => void
}) {
  return (
    <fieldset>
      <legend className="mb-1 text-sm font-bold">
        {etiqueta} <span className="font-semibold text-ink-soft">(obligatorio)</span>
      </legend>
      <div className="flex flex-wrap gap-2">
        {opciones.map((opcion) => (
          <label
            key={opcion}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line px-4 text-sm font-bold transition hover:border-primary/40 has-checked:border-primary has-checked:bg-tono-azul has-focus-visible:ring-3 has-focus-visible:ring-primary"
          >
            <input
              type="radio"
              name={nombre}
              value={opcion}
              required
              defaultChecked={opcion === valor}
              onChange={() => onCambio?.(opcion)}
              className="accent-primary"
            />
            {opcion}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function Seccion({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-extrabold">{titulo}</h2>
      {children}
    </section>
  )
}
