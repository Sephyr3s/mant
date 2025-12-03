import { AlertTriangle, CheckCircle, AlertCircle } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

interface AlertBadgeProps {
  type: "rojo" | "amarillo" | "verde"
  showTooltip?: boolean
  tooltipText?: string
}

const alertConfig = {
  rojo: {
    icon: AlertCircle,
    bgColor: "bg-[#ef4444]",
    textColor: "text-white",
    defaultTooltip: "Mantenimiento vencido",
  },
  amarillo: {
    icon: AlertTriangle,
    bgColor: "bg-[#eab308]",
    textColor: "text-white",
    defaultTooltip: "Mantenimiento próximo",
  },
  verde: {
    icon: CheckCircle,
    bgColor: "bg-[#22c55e]",
    textColor: "text-white",
    defaultTooltip: "Sin alertas",
  },
}

export function AlertBadge({ type, showTooltip = true, tooltipText }: AlertBadgeProps) {
  const config = alertConfig[type]
  const Icon = config.icon

  const badge = (
    <div className={cn("flex h-7 w-7 items-center justify-center rounded-full", config.bgColor)}>
      <Icon className={cn("h-4 w-4", config.textColor)} />
    </div>
  )

  if (!showTooltip) return badge

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>{badge}</TooltipTrigger>
        <TooltipContent>
          <p>{tooltipText || config.defaultTooltip}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
