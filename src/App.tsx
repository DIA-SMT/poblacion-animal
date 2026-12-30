import { FlaskConical, LockKeyhole } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { atencionesIniciales, pacientesIniciales, profesionales } from './datosDePrueba.ts'
import { Bloqueo } from './pantallas/Bloqueo.tsx'
import { Ficha } from './pantallas/Ficha.tsx'
import { Ingreso } from './pantallas/Ingreso.tsx'
import { NuevaAtencion } from './pantallas/NuevaAtencion.tsx'
import { NuevoPaciente } from './pantallas/NuevoPaciente.tsx'
import { Pacientes } from './pantallas/Pacientes.tsx'
import { cerrarSesion, esBoceto } from './sesion.ts'
import type { Profesional } from './tipos.ts'

const MINUTOS_PARA_BLOQUEAR = 5

type Vista = { pantalla: 'pacientes' | 'nuevoPaciente' } | { pantalla: 'ficha' | 'nuevaAtencion'; pacienteId: string }

function App() {
  const [usuario, setUsuario] = useState<Profesional>()
  // Quienes ya entraron en esta pestaña, para mostrar su nombre en lo que cargaron.
  const [conocidos, setConocidos] = useState(profesionales)
  const bloqueado = usuario === undefined
  const [vista, setVista] = useState<Vista>({ pantalla: 'pacientes' })
  const [pacientes, setPacientes] = useState(pacientesIniciales)
  const [atenciones, setAtenciones] = useState(atencionesIniciales)

  const entrar = (profesional: Profesional) => {
    setConocidos((antes) => [...antes.filter(({ id }) => id !== profesional.id), profesional])
    setUsuario(profesional)
  }

  const bloquear = useCallback(() => {
    // Primero se tapa la pantalla: no hay que esperar a que responda Supabase.
    setUsuario(undefined)
    if (!esBoceto) cerrarSesion().catch(() => undefined)
  }, [])

  useEffect(() => {
    if (bloqueado) return
    let espera = 0
    const reiniciar = () => {
      window.clearTimeout(espera)
      espera = window.setTimeout(bloquear, MINUTOS_PARA_BLOQUEAR * 60_000)
    }
    const eventos = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchmove'] as const
    reiniciar()
    for (const evento of eventos) window.addEventListener(evento, reiniciar, { passive: true })
    return () => {
      window.clearTimeout(espera)
      for (const evento of eventos) window.removeEventListener(evento, reiniciar)
    }
  }, [bloqueado, bloquear])

  const ir = (nueva: Vista) => {
    setVista(nueva)
    window.scrollTo(0, 0)
  }

  const historiaDe = (pacienteId: string) =>
    atenciones.filter((atencion) => atencion.pacienteId === pacienteId).sort((a, b) => b.fecha.getTime() - a.fecha.getTime())

  const paciente = 'pacienteId' in vista ? pacientes.find(({ id }) => id === vista.pacienteId) : undefined
  const nombreDe = (id: string) => conocidos.find((profesional) => profesional.id === id)?.nombre ?? 'Sin dato'
  const firma = usuario?.nombre ?? ''
  const hayBorrador = vista.pantalla === 'nuevaAtencion' || vista.pantalla === 'nuevoPaciente'

  return (
    <>
      {bloqueado &&
        (esBoceto ? (
          <Bloqueo profesionales={profesionales} hayBorrador={hayBorrador} onEntrar={entrar} />
        ) : (
          <Ingreso hayBorrador={hayBorrador} recuperar={conocidos === profesionales} onEntrar={entrar} />
        ))}
      {/* Se oculta en lugar de desmontarse para no perder lo que se estaba escribiendo. */}
      <div hidden={bloqueado}>
        <p className="flex items-center justify-center gap-2 bg-amarillo px-4 py-2 text-center text-sm font-semibold">
          <FlaskConical className="size-4 shrink-0" aria-hidden />
          {esBoceto ? 'Boceto con datos inventados.' : 'Sistema en desarrollo, con pacientes inventados.'} Lo que cargues se borra al cerrar la página.
        </p>
        <header className="border-b border-line bg-white">
          <div className="mx-auto flex min-h-[72px] max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
            <p className="text-xl font-extrabold tracking-tight">
              Historia clínica<span className="text-amarillo-texto">.</span>{' '}
              <span className="text-base font-bold text-primary">Veterinaria municipal</span>
            </p>
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold">{firma}</span>
              <button
                type="button"
                onClick={bloquear}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line px-4 text-sm font-bold hover:border-primary/40"
              >
                <LockKeyhole className="size-4 text-primary" aria-hidden /> Cambiar usuario
              </button>
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          {vista.pantalla === 'pacientes' && (
            <Pacientes
              pacientes={pacientes}
              ultimaAtencion={(id) => historiaDe(id)[0]}
              onAbrir={(pacienteId) => ir({ pantalla: 'ficha', pacienteId })}
              onNuevo={() => ir({ pantalla: 'nuevoPaciente' })}
            />
          )}
          {vista.pantalla === 'nuevoPaciente' && (
            <NuevoPaciente
              firma={firma}
              onCancelar={() => ir({ pantalla: 'pacientes' })}
              onGuardar={(datos) => {
                const id = `p${pacientes.length + 1}`
                setPacientes([{ ...datos, id }, ...pacientes])
                ir({ pantalla: 'ficha', pacienteId: id })
              }}
            />
          )}
          {vista.pantalla === 'ficha' && paciente && (
            <Ficha
              paciente={paciente}
              atenciones={historiaDe(paciente.id)}
              nombreDe={nombreDe}
              onVolver={() => ir({ pantalla: 'pacientes' })}
              onNuevaAtencion={() => ir({ pantalla: 'nuevaAtencion', pacienteId: paciente.id })}
              onCorregir={(atencionId, texto) =>
                setAtenciones(
                  atenciones.map((atencion) =>
                    atencion.id === atencionId
                      ? {
                          ...atencion,
                          correcciones: [...atencion.correcciones, { fecha: new Date(), profesionalId: usuario!.id, texto }],
                        }
                      : atencion,
                  ),
                )
              }
            />
          )}
          {vista.pantalla === 'nuevaAtencion' && paciente && (
            <NuevaAtencion
              paciente={paciente}
              anterior={historiaDe(paciente.id)[0]}
              firma={firma}
              onCancelar={() => ir({ pantalla: 'ficha', pacienteId: paciente.id })}
              onGuardar={(datos) => {
                setAtenciones([
                  ...atenciones,
                  {
                    ...datos,
                    id: `a${atenciones.length + 1}`,
                    pacienteId: paciente.id,
                    fecha: new Date(),
                    profesionalId: usuario!.id,
                    correcciones: [],
                  },
                ])
                ir({ pantalla: 'ficha', pacienteId: paciente.id })
              }}
            />
          )}
        </main>
      </div>
    </>
  )
}

export default App
