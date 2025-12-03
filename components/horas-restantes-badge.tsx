import { AlertTriangle, Clock } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

interface HorasRestantesBadgeProps {
  horasRestantes: number
}

export function HorasRestantesBadge({ horasRestantes }: HorasRestantesBadgeProps) {
  const isOverdue = horasRestantes < 0
  const isWarning = horasRestantes >= 0 && horasRestantes < 50
  const isOk = horasRestantes >= 50

  let bgColor = "bg-gray-100"
  let textColor = "text-gray-700"
  let Icon = Clock
  let tooltipText = "Tiempo restante normal"

  if (isOverdue) {
    bgColor = "bg-[#ef4444]/10"
    textColor = "text-[#ef4444]"
    Icon = AlertTriangle
    tooltipText = "Mantenimiento vencido"
  } else if (isWarning) {
    bgColor = "bg-[#eab308]/10"
    textColor = "text-[#eab308]"
    Icon = AlertTriangle
    tooltipText = "Mantenimiento próximo"
  } else if (isOk) {
    bgColor = "bg-[#22c55e]/10"
    textColor = "text-[#22c55e]"
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
              bgColor,
              textColor,
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            {horasRestantes} hrs
          </span>
        </TooltipTrigger>
        <TooltipContent>
          <p>{tooltipText}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
