import { TriangleAlert } from 'lucide-react'
import { useState } from 'react'
import { Opciones, Seccion, Texto, TextoLargo } from '../componentes/campos.tsx'
import { Formulario } from '../componentes/Formulario.tsx'
import { leer } from '../formularios.ts'
import type { Atencion, Estado, Paciente, TipoAtencion } from '../tipos.ts'

const tipos: readonly TipoAtencion[] = ['Consulta', 'Cirugía', 'Control']
const certezas: readonly Atencion['certeza'][] = ['Presuntivo', 'Confirmado']
const estados: readonly Estado[] = ['En tratamiento', 'Internado', 'Derivado', 'De alta']

export type DatosAtencion = Omit<Atencion, 'id' | 'pacienteId' | 'fecha' | 'profesionalId' | 'correcciones'>

export function NuevaAtencion({
  paciente,
  anterior,
  firma,
  onGuardar,
  onCancelar,
}: {
  paciente: Paciente
  anterior?: Atencion
  firma: string
  onGuardar: (datos: DatosAtencion) => void
  onCancelar: () => void
}) {
  const [tipo, setTipo] = useState('')

  return (
    <Formulario
      titulo={`Nueva atención de ${paciente.nombre}`}
      guardar="Guardar atención"
      firma={firma}
      onCancelar={onCancelar}
      bajada={
        <div className="space-y-2">
          <p>La fecha, la hora y tu nombre se registran solos al guardar.</p>
          {paciente.alertas && (
            <p className="flex items-center gap-2.5 rounded-2xl bg-pendiente-bg px-4 py-3 font-bold text-pendiente">
              <TriangleAlert className="size-5 shrink-0" aria-hidden /> {paciente.alertas}
            </p>
          )}
          {anterior && (
            <p className="rounded-2xl bg-tono-azul px-4 py-3 text-ink">
              <strong>Pendiente de la atención anterior:</strong> {anterior.proximosPasos}
            </p>
          )}
        </div>
      }
      onGuardar={(datos) =>
        onGuardar({
          tipo: leer(datos, 'tipo') as TipoAtencion,
          motivo: leer(datos, 'motivo')!,
          antecedentes: leer(datos, 'antecedentes'),
          peso: leer(datos, 'peso'),
          temperatura: leer(datos, 'temperatura'),
          frecuenciaCardiaca: leer(datos, 'frecuenciaCardiaca'),
          frecuenciaRespiratoria: leer(datos, 'frecuenciaRespiratoria'),
          hallazgos: leer(datos, 'hallazgos'),
          diagnostico: leer(datos, 'diagnostico')!,
          certeza: leer(datos, 'certeza') as Atencion['certeza'],
          estudios: leer(datos, 'estudios'),
          procedimiento: leer(datos, 'procedimiento'),
          anestesia: leer(datos, 'anestesia'),
          complicaciones: leer(datos, 'complicaciones'),
          tratamiento: leer(datos, 'tratamiento')!,
          medicacion: leer(datos, 'medicacion'),
          proximosPasos: leer(datos, 'proximosPasos')!,
          proximoControl: leer(datos, 'proximoControl'),
          estado: leer(datos, 'estado') as Estado,
        })
      }
    >
      <Seccion titulo="Motivo">
        <Opciones nombre="tipo" etiqueta="Tipo de atención" opciones={tipos} onCambio={setTipo} />
        <Texto nombre="motivo" etiqueta="Motivo" obligatorio />
        <TextoLargo nombre="antecedentes" etiqueta="Antecedentes del cuadro" ayuda="Desde cuándo, qué síntomas tiene y qué recibió antes." />
      </Seccion>
      <Seccion titulo="Examen">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Texto nombre="peso" etiqueta="Peso (kg)" modo="decimal" />
          <Texto nombre="temperatura" etiqueta="Temperatura (°C)" modo="decimal" />
          <Texto nombre="frecuenciaCardiaca" etiqueta="Latidos/min" modo="numeric" />
          <Texto nombre="frecuenciaRespiratoria" etiqueta="Respiraciones/min" modo="numeric" />
        </div>
        <TextoLargo nombre="hallazgos" etiqueta="Hallazgos del examen" />
      </Seccion>
      <Seccion titulo="Diagnóstico">
        <Texto nombre="diagnostico" etiqueta="Diagnóstico" obligatorio />
        <Opciones nombre="certeza" etiqueta="El diagnóstico es" opciones={certezas} />
        <TextoLargo nombre="estudios" etiqueta="Estudios" ayuda="Pedidos o resultados." />
      </Seccion>
      {tipo === 'Cirugía' && (
        <Seccion titulo="Cirugía">
          <Texto nombre="procedimiento" etiqueta="Procedimiento" obligatorio />
          <div className="grid gap-4 sm:grid-cols-2">
            <Texto nombre="anestesia" etiqueta="Anestesia" />
            <Texto nombre="complicaciones" etiqueta="Complicaciones" />
          </div>
        </Seccion>
      )}
      <Seccion titulo="Tratamiento">
        <TextoLargo nombre="tratamiento" etiqueta="Tratamiento" obligatorio />
        <TextoLargo nombre="medicacion" etiqueta="Medicación" ayuda="Droga, dosis, vía, frecuencia y duración." />
      </Seccion>
      <Seccion titulo="Para seguir el caso">
        <TextoLargo nombre="proximosPasos" etiqueta="Próximos pasos" obligatorio ayuda="Escribilo para quien lo atienda después, aunque no estés." />
        <Opciones nombre="estado" etiqueta="Cómo queda el paciente" opciones={estados} />
        <div className="max-w-xs">
          <Texto nombre="proximoControl" etiqueta="Fecha del próximo control" tipo="date" />
        </div>
      </Seccion>
    </Formulario>
  )
}
