import { CalendarClock, ChevronRight, Plus, Search } from 'lucide-react'
import { useState } from 'react'
import { Boton, PastillaEstado, Tarjeta, Titulo } from '../componentes/ui.tsx'
import { aDia, mostrarDia } from '../fechas.ts'
import type { Atencion, Paciente } from '../tipos.ts'

const filtros = ['Todos', 'Para controlar', 'Internados'] as const

const normalizar = (texto: string) => texto.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

export function Pacientes({
  pacientes,
  ultimaAtencion,
  onAbrir,
  onNuevo,
}: {
  pacientes: Paciente[]
  ultimaAtencion: (pacienteId: string) => Atencion | undefined
  onAbrir: (id: string) => void
  onNuevo: () => void
}) {
  const [busqueda, setBusqueda] = useState('')
  const [filtro, setFiltro] = useState<(typeof filtros)[number]>('Todos')
  const [hoy] = useState(() => aDia(new Date()))

  const cumple = (paciente: Paciente, cual: (typeof filtros)[number]) => {
    const ultima = ultimaAtencion(paciente.id)
    if (cual === 'Internados') return ultima?.estado === 'Internado'
    if (cual === 'Para controlar')
      return ultima !== undefined && ultima.estado !== 'De alta' && !!ultima.proximoControl && ultima.proximoControl <= hoy
    return true
  }

  const palabras = normalizar(busqueda).split(/\s+/).filter(Boolean)
  const visibles = pacientes.filter((paciente) => {
    const { responsable } = paciente
    const texto = normalizar(
      [
        paciente.nombre,
        paciente.especie,
        paciente.raza,
        paciente.senas,
        paciente.microchip,
        responsable?.nombre,
        responsable?.telefono,
        responsable?.dni,
      ].join(' '),
    )
    return cumple(paciente, filtro) && palabras.every((palabra) => texto.includes(palabra))
  })

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <Titulo>Pacientes</Titulo>
        <Boton variante="principal" onClick={onNuevo}>
          <Plus className="size-5" aria-hidden /> Nuevo paciente
        </Boton>
      </div>

      <label className="relative mt-6 block">
        <span className="sr-only">Buscar paciente</span>
        <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-primary" aria-hidden />
        <input
          type="search"
          value={busqueda}
          onChange={(evento) => setBusqueda(evento.target.value)}
          placeholder="Nombre, señas, responsable, teléfono o DNI"
          className="h-14 w-full rounded-2xl border border-line bg-white pl-12 pr-4 text-base shadow-soft placeholder:text-ink-soft focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
      </label>

      <div className="mt-4 flex flex-wrap gap-2">
        {filtros.map((opcion) => (
          <button
            key={opcion}
            type="button"
            aria-pressed={filtro === opcion}
            onClick={() => setFiltro(opcion)}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-bold transition hover:border-primary/40 aria-pressed:border-primary aria-pressed:bg-tono-azul aria-pressed:text-tono-azul-fg"
          >
            {opcion}
            <span className="text-ink-soft">{pacientes.filter((paciente) => cumple(paciente, opcion)).length}</span>
          </button>
        ))}
      </div>

      <Tarjeta className="mt-5 p-2 sm:p-3">
        {visibles.length === 0 ? (
          <div className="px-4 py-12 text-center">
            <p className="text-lg font-bold">No hay pacientes para mostrar</p>
            <p className="mt-1 text-ink-soft">Probá con otra búsqueda o cargá un paciente nuevo.</p>
          </div>
        ) : (
          <ul>
            {visibles.map((paciente) => {
              const ultima = ultimaAtencion(paciente.id)
              return (
                <li key={paciente.id}>
                  <button
                    type="button"
                    onClick={() => onAbrir(paciente.id)}
                    className="grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 rounded-2xl p-3 text-left transition hover:bg-canvas sm:p-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_9rem_auto]"
                  >
                    <span>
                      <span className="block text-lg font-extrabold">{paciente.nombre}</span>
                      <span className="block text-sm text-ink-soft">
                        {[paciente.especie, paciente.sexo, paciente.edad].filter(Boolean).join(', ')}
                      </span>
                      <span className="block text-sm text-ink-soft">{paciente.responsable?.nombre ?? paciente.situacion}</span>
                    </span>
                    <span className="col-span-2 row-start-2 md:col-span-1 md:row-start-auto">
                      <span className="block font-semibold">{ultima?.diagnostico ?? 'Sin atenciones'}</span>
                      {ultima?.proximoControl && ultima.estado !== 'De alta' && (
                        <span className="flex items-center gap-1.5 text-sm text-ink-soft">
                          <CalendarClock className="size-4 shrink-0 text-primary" aria-hidden />
                          {ultima.proximoControl === hoy
                            ? 'Control hoy'
                            : `${ultima.proximoControl < hoy ? 'Control vencido' : 'Control'}: ${mostrarDia(ultima.proximoControl)}`}
                        </span>
                      )}
                    </span>
                    <span className="justify-self-end md:justify-self-start">{ultima && <PastillaEstado estado={ultima.estado} />}</span>
                    <ChevronRight className="hidden size-5 text-ink-soft md:block" aria-hidden />
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </Tarjeta>
    </>
  )
}
