// Tipos para la aplicación de mantenimiento de maquinaria pesada

export type UserRole = "admin" | "tecnico"

export interface User {
  id: string
  email: string
  nombre: string
  role: UserRole
}

export interface Equipo {
  id: string
  nombre: string
  marca: string
  placa: string
  numeroInterno: string
  horometroActual: number
  imagen?: string
  descripcionAdicional?: string
  createdAt: Date
}

export type EstadoMantenimiento = "pendiente" | "en_progreso" | "completado"
export type UrgenciaMantenimiento = "alta" | "media" | "baja"
export type CategoriaMantenimiento = "correctivo_inmediato" | "preventivo" | "predictivo" | "programado"

export interface Mantenimiento {
  id: string
  equipoId: string
  tipo: string
  estado: EstadoMantenimiento
  urgencia: UrgenciaMantenimiento
  prioridad: number
  horometroAlMantenimiento: number
  categoria: CategoriaMantenimiento
  periodoRecomendado: number // en horas
  observaciones?: string
  createdAt: Date
  updatedAt: Date
}

// Helpers para calcular horas restantes
export function calcularHorasRestantes(horometroActual: number, horometroAlMantenimiento: number): number {
  return horometroAlMantenimiento - horometroActual
}

export function getAlertaEquipo(equipo: Equipo, mantenimientos: Mantenimiento[]): "rojo" | "amarillo" | "verde" {
  const mantenimientosEquipo = mantenimientos.filter((m) => m.equipoId === equipo.id && m.estado !== "completado")

  for (const m of mantenimientosEquipo) {
    const horasRestantes = calcularHorasRestantes(equipo.horometroActual, m.horometroAlMantenimiento)
    if (horasRestantes < 0) return "rojo"
    if (horasRestantes < 50) return "amarillo"
  }

  return "verde"
}
