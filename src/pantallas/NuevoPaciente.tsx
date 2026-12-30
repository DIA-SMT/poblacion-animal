import { useState } from 'react'
import { Opciones, Seccion, Texto, TextoLargo } from '../componentes/campos.tsx'
import { Formulario } from '../componentes/Formulario.tsx'
import { leer } from '../formularios.ts'
import type { Paciente, Situacion } from '../tipos.ts'

const situaciones: readonly Situacion[] = ['Con responsable', 'Comunitario', 'Sin responsable']

export function NuevoPaciente({
  firma,
  onGuardar,
  onCancelar,
}: {
  firma: string
  onGuardar: (paciente: Omit<Paciente, 'id'>) => void
  onCancelar: () => void
}) {
  const [situacion, setSituacion] = useState<string>('Con responsable')

  return (
    <Formulario
      titulo="Nuevo paciente"
      bajada="Completá lo obligatorio y seguí. El resto se puede dejar vacío."
      guardar="Guardar paciente"
      firma={firma}
      onCancelar={onCancelar}
      onGuardar={(datos) => {
        onGuardar({
          nombre: leer(datos, 'nombre')!,
          especie: leer(datos, 'especie')!,
          sexo: leer(datos, 'sexo')!,
          castrado: leer(datos, 'castrado')!,
          situacion: leer(datos, 'situacion') as Situacion,
          raza: leer(datos, 'raza'),
          edad: leer(datos, 'edad'),
          senas: leer(datos, 'senas'),
          microchip: leer(datos, 'microchip'),
          alertas: leer(datos, 'alertas'),
          responsable: ['responsable', 'telefono', 'dni', 'domicilio'].some((campo) => leer(datos, campo))
            ? {
                nombre: leer(datos, 'responsable') ?? 'Nombre sin cargar',
                telefono: leer(datos, 'telefono'),
                dni: leer(datos, 'dni'),
                domicilio: leer(datos, 'domicilio'),
              }
            : undefined,
        })
      }}
    >
      <Seccion titulo="Animal">
        <Texto nombre="nombre" etiqueta="Nombre" obligatorio ayuda="Si no tiene, poné una descripción corta." />
        <Opciones nombre="especie" etiqueta="Especie" opciones={['Perro', 'Gato', 'Otra']} />
        <Opciones nombre="sexo" etiqueta="Sexo" opciones={['Macho', 'Hembra', 'Sin determinar']} />
        <Opciones nombre="castrado" etiqueta="Castrado" opciones={['Sí', 'No', 'No se sabe']} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Texto nombre="raza" etiqueta="Raza" />
          <Texto nombre="edad" etiqueta="Edad aproximada" />
          <Texto nombre="senas" etiqueta="Color y señas" />
          <Texto nombre="microchip" etiqueta="Microchip" modo="numeric" />
        </div>
        <TextoLargo nombre="alertas" etiqueta="Alergias y antecedentes importantes" ayuda="Se muestra destacado en la ficha." />
      </Seccion>
      <Seccion titulo="Responsable">
        <Opciones nombre="situacion" etiqueta="Situación" opciones={situaciones} valor={situacion} onCambio={setSituacion} />
        {situacion !== 'Sin responsable' && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Texto
              nombre="responsable"
              etiqueta={situacion === 'Comunitario' ? 'Quién lo cuida o lo trajo' : 'Nombre y apellido'}
              obligatorio={situacion === 'Con responsable'}
            />
            <Texto nombre="telefono" etiqueta="Teléfono" tipo="tel" obligatorio={situacion === 'Con responsable'} />
            <Texto nombre="dni" etiqueta="DNI" modo="numeric" />
            <Texto nombre="domicilio" etiqueta="Domicilio o barrio" />
          </div>
        )}
      </Seccion>
    </Formulario>
  )
}
