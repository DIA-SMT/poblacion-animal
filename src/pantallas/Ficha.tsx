import { ArrowLeft, ArrowRight, Plus, TriangleAlert } from 'lucide-react'
import { useState } from 'react'
import { Boton, Dato, PastillaEstado, Tarjeta, Titulo } from '../componentes/ui.tsx'
import { mostrarDia, mostrarFecha } from '../fechas.ts'
import type { Atencion, Paciente } from '../tipos.ts'

type Props = {
  paciente: Paciente
  /** De la más reciente a la más antigua. */
  atenciones: Atencion[]
  nombreDe: (profesionalId: string) => string
  onVolver: () => void
  onNuevaAtencion: () => void
  onCorregir: (atencionId: string, texto: string) => void
}

export function Ficha({ paciente, atenciones, nombreDe, onVolver, onNuevaAtencion, onCorregir }: Props) {
  const ultima = atenciones[0]
  const { responsable } = paciente

  return (
    <>
      <button
        type="button"
        onClick={onVolver}
        className="mb-4 inline-flex min-h-11 cursor-pointer items-center gap-2 font-bold text-primary hover:underline"
      >
        <ArrowLeft className="size-5" aria-hidden /> Pacientes
      </button>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Titulo>{paciente.nombre}</Titulo>
          <p className="mt-2 text-ink-soft">{[paciente.especie, paciente.raza, paciente.sexo, paciente.edad].filter(Boolean).join(', ')}</p>
        </div>
        <Boton variante="principal" onClick={onNuevaAtencion}>
          <Plus className="size-5" aria-hidden /> Nueva atención
        </Boton>
      </div>

      {paciente.alertas && (
        <p className="mt-5 flex items-center gap-2.5 rounded-2xl bg-pendiente-bg px-4 py-3 font-bold text-pendiente">
          <TriangleAlert className="size-5 shrink-0" aria-hidden /> {paciente.alertas}
        </p>
      )}

      <div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="space-y-5">
          {ultima && (
            <section className="on-dark rounded-[1.6rem] bg-institucional p-5 text-white sm:p-7" aria-labelledby="para-seguir">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 id="para-seguir" className="text-xl font-extrabold">
                  Para seguir el caso
                </h2>
                <PastillaEstado estado={ultima.estado} />
              </div>
              <p className="mt-3 flex gap-3 text-lg leading-relaxed">
                <ArrowRight className="mt-1 size-5 shrink-0 text-amarillo" aria-hidden />
                {ultima.proximosPasos}
              </p>
              <p className="mt-3 text-sm text-white/85">
                {ultima.proximoControl && `Próximo control: ${mostrarDia(ultima.proximoControl)}. `}
                Lo dejó escrito {nombreDe(ultima.profesionalId)} el {mostrarFecha(ultima.fecha)}.
              </p>
            </section>
          )}

          <h2 className="pt-2 text-xl font-extrabold">Historia clínica</h2>
          {atenciones.length === 0 && (
            <Tarjeta>
              <p className="font-bold">Todavía no tiene atenciones</p>
              <p className="text-ink-soft">Cargá la primera con el botón Nueva atención.</p>
            </Tarjeta>
          )}
          {atenciones.map((atencion) => (
            <DetalleAtencion key={atencion.id} atencion={atencion} nombreDe={nombreDe} onCorregir={onCorregir} />
          ))}
        </div>

        <Tarjeta>
          <h2 className="text-lg font-extrabold">Datos del paciente</h2>
          <dl className="mt-4 space-y-3">
            <Dato nombre="Castrado">{paciente.castrado}</Dato>
            <Dato nombre="Color y señas">{paciente.senas}</Dato>
            <Dato nombre="Microchip">{paciente.microchip}</Dato>
            <Dato nombre="Situación">{paciente.situacion}</Dato>
          </dl>
          {responsable && (
            <>
              <h2 className="mt-6 border-t border-line pt-5 text-lg font-extrabold">Responsable</h2>
              <dl className="mt-4 space-y-3">
                <Dato nombre="Nombre">{responsable.nombre}</Dato>
                <Dato nombre="Teléfono">{responsable.telefono}</Dato>
                <Dato nombre="DNI">{responsable.dni}</Dato>
                <Dato nombre="Domicilio o barrio">{responsable.domicilio}</Dato>
              </dl>
            </>
          )}
        </Tarjeta>
      </div>
    </>
  )
}

function DetalleAtencion({
  atencion,
  nombreDe,
  onCorregir,
}: {
  atencion: Atencion
  nombreDe: Props['nombreDe']
  onCorregir: Props['onCorregir']
}) {
  const [corrigiendo, setCorrigiendo] = useState(false)
  const [texto, setTexto] = useState('')
  const signos = [
    atencion.peso && `${atencion.peso} kg`,
    atencion.temperatura && `${atencion.temperatura} °C`,
    atencion.frecuenciaCardiaca && `${atencion.frecuenciaCardiaca} latidos/min`,
    atencion.frecuenciaRespiratoria && `${atencion.frecuenciaRespiratoria} resp./min`,
  ].filter(Boolean)

  return (
    <article>
      <Tarjeta>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm text-ink-soft">
              <strong className="text-ink">{atencion.tipo}</strong>, {mostrarFecha(atencion.fecha)}, {nombreDe(atencion.profesionalId)}
            </p>
            <h3 className="mt-1 text-lg font-extrabold">{atencion.motivo}</h3>
          </div>
          <PastillaEstado estado={atencion.estado} />
        </div>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          <Dato nombre={`Diagnóstico ${atencion.certeza.toLowerCase()}`}>
            <strong>{atencion.diagnostico}</strong>
          </Dato>
          <Dato nombre="Tratamiento">{atencion.tratamiento}</Dato>
          <Dato nombre="Medicación">{atencion.medicacion}</Dato>
          <Dato nombre="Procedimiento">{atencion.procedimiento}</Dato>
          <Dato nombre="Anestesia">{atencion.anestesia}</Dato>
          <Dato nombre="Complicaciones">{atencion.complicaciones}</Dato>
          <Dato nombre="Antecedentes del cuadro">{atencion.antecedentes}</Dato>
          <Dato nombre="Signos">{signos.join(', ')}</Dato>
          <Dato nombre="Hallazgos del examen">{atencion.hallazgos}</Dato>
          <Dato nombre="Estudios">{atencion.estudios}</Dato>
          <Dato nombre="Próximos pasos">{atencion.proximosPasos}</Dato>
        </dl>

        {atencion.correcciones.map((correccion) => (
          <div key={correccion.fecha.getTime()} className="mt-4 rounded-2xl bg-tono-azul px-4 py-3">
            <p className="text-sm text-ink-soft">
              <strong className="text-ink">Corrección</strong> de {nombreDe(correccion.profesionalId)}, {mostrarFecha(correccion.fecha)}
            </p>
            <p className="whitespace-pre-line">{correccion.texto}</p>
          </div>
        ))}

        <div className="mt-4 border-t border-line pt-3">
          {corrigiendo ? (
            <form
              className="space-y-3"
              onSubmit={(evento) => {
                evento.preventDefault()
                if (!texto.trim()) return
                onCorregir(atencion.id, texto.trim())
                setTexto('')
                setCorrigiendo(false)
              }}
            >
              <label className="grid gap-1">
                <span className="text-sm font-bold">Qué hay que corregir o agregar</span>
                <textarea
                  autoFocus
                  required
                  rows={2}
                  value={texto}
                  onChange={(evento) => setTexto(evento.target.value)}
                  className="w-full rounded-xl border border-line px-3 py-2.5 text-base focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
                <span className="text-sm text-ink-soft">El texto original no cambia. Esto queda debajo, con tu nombre y la fecha.</span>
              </label>
              <div className="flex flex-wrap gap-2">
                <Boton variante="azul" tipo="submit">
                  Guardar corrección
                </Boton>
                <Boton
                  onClick={() => {
                    setTexto('')
                    setCorrigiendo(false)
                  }}
                >
                  Cancelar
                </Boton>
              </div>
            </form>
          ) : (
            <Boton variante="suave" onClick={() => setCorrigiendo(true)}>
              Agregar corrección
            </Boton>
          )}
        </div>
      </Tarjeta>
    </article>
  )
}
