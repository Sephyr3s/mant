import { cn } from "@/lib/utils"
import type { EstadoMantenimiento, UrgenciaMantenimiento } from "@/lib/types"

interface StatusBadgeProps {
  estado: EstadoMantenimiento
}

const estadoConfig = {
  pendiente: {
    label: "Pendiente",
    bgColor: "bg-[#ef4444]/10",
    textColor: "text-[#ef4444]",
    dotColor: "bg-[#ef4444]",
  },
  en_progreso: {
    label: "En Progreso",
    bgColor: "bg-[#eab308]/10",
    textColor: "text-[#eab308]",
    dotColor: "bg-[#eab308]",
  },
  completado: {
    label: "Completado",
    bgColor: "bg-[#22c55e]/10",
    textColor: "text-[#22c55e]",
    dotColor: "bg-[#22c55e]",
  },
}

export function StatusBadge({ estado }: StatusBadgeProps) {
  const config = estadoConfig[estado]

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        config.bgColor,
        config.textColor,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", config.dotColor)} />
      {config.label}
    </span>
  )
}

interface UrgenciaBadgeProps {
  urgencia: UrgenciaMantenimiento
}

const urgenciaConfig = {
  alta: {
    label: "Alta",
    bgColor: "bg-[#ef4444]/10",
    textColor: "text-[#ef4444]",
  },
  media: {
    label: "Media",
    bgColor: "bg-[#eab308]/10",
    textColor: "text-[#eab308]",
  },
  baja: {
    label: "Baja",
    bgColor: "bg-[#22c55e]/10",
    textColor: "text-[#22c55e]",
  },
}

export function UrgenciaBadge({ urgencia }: UrgenciaBadgeProps) {
  const config = urgenciaConfig[urgencia]

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
        config.bgColor,
        config.textColor,
      )}
    >
      {config.label}
    </span>
  )
}
