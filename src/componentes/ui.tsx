import type { ReactNode } from 'react'
import type { Estado } from '../tipos.ts'

const coloresDeEstado: Record<Estado, string> = {
  'En tratamiento': 'bg-ejecucion-bg text-ejecucion',
  Internado: 'bg-pendiente-bg text-pendiente',
  Derivado: 'bg-especial-bg text-especial',
  'De alta': 'bg-finalizado-bg text-finalizado',
}

export function PastillaEstado({ estado }: { estado: Estado }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${coloresDeEstado[estado]}`}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {estado}
    </span>
  )
}

export function Tarjeta({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-[1.6rem] bg-white p-4 shadow-soft ring-1 ring-line/70 sm:p-6 ${className}`}>{children}</div>
  )
}

export function Titulo({ children }: { children: ReactNode }) {
  return (
    <h1 className="text-[1.9rem] font-extrabold leading-tight tracking-[-0.02em] text-balance sm:text-[2.4rem]">
      <span className="leaf mr-3 align-middle" aria-hidden />
      {children}
    </h1>
  )
}

const variantes = {
  principal: 'bg-amarillo px-6 text-ink shadow-glow-sm hover:-translate-y-0.5 hover:shadow-glow-hover',
  azul: 'bg-primary px-5 text-white hover:bg-institucional',
  suave: 'bg-tono-azul px-4 text-sm text-tono-azul-fg hover:bg-primary hover:text-white',
  neutro: 'border border-line bg-white px-4 text-sm text-ink hover:border-primary/40',
} as const

export function Boton({
  variante = 'neutro',
  tipo = 'button',
  deshabilitado,
  onClick,
  children,
}: {
  variante?: keyof typeof variantes
  tipo?: 'button' | 'submit'
  deshabilitado?: boolean
  onClick?: () => void
  children: ReactNode
}) {
  return (
    <button
      type={tipo}
      disabled={deshabilitado}
      onClick={onClick}
      className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full font-bold transition disabled:cursor-wait disabled:opacity-60 ${variantes[variante]}`}
    >
      {children}
    </button>
  )
}

export function Dato({ nombre, children }: { nombre: string; children?: ReactNode }) {
  if (!children) return null
  return (
    <div>
      <dt className="text-xs font-bold uppercase tracking-wide text-ink-soft">{nombre}</dt>
      <dd className="mt-0.5 leading-relaxed whitespace-pre-line">{children}</dd>
    </div>
  )
}
