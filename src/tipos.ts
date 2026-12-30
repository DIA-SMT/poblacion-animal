export type Profesional = { id: string; nombre: string }

export type Responsable = {
  nombre: string
  telefono?: string
  dni?: string
  domicilio?: string
}

export type Situacion = 'Con responsable' | 'Comunitario' | 'Sin responsable'

export type Paciente = {
  id: string
  nombre: string
  especie: string
  sexo: string
  castrado: string
  situacion: Situacion
  raza?: string
  edad?: string
  senas?: string
  microchip?: string
  alertas?: string
  responsable?: Responsable
}

export type TipoAtencion = 'Consulta' | 'Cirugía' | 'Control'
export type Estado = 'En tratamiento' | 'Internado' | 'Derivado' | 'De alta'

/** Texto que se suma a una atención ya guardada. El original no se modifica. */
export type Correccion = { fecha: Date; profesionalId: string; texto: string }

export type Atencion = {
  id: string
  pacienteId: string
  fecha: Date
  profesionalId: string
  tipo: TipoAtencion
  motivo: string
  antecedentes?: string
  peso?: string
  temperatura?: string
  frecuenciaCardiaca?: string
  frecuenciaRespiratoria?: string
  hallazgos?: string
  diagnostico: string
  certeza: 'Presuntivo' | 'Confirmado'
  estudios?: string
  procedimiento?: string
  anestesia?: string
  complicaciones?: string
  tratamiento: string
  medicacion?: string
  proximosPasos: string
  /** Fecha local en formato AAAA-MM-DD. */
  proximoControl?: string
  estado: Estado
  correcciones: Correccion[]
}
