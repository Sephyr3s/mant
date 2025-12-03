"use client"

import { useRouter } from "next/navigation"
import { Eye } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { StatusBadge, UrgenciaBadge } from "./status-badge"
import { HorasRestantesBadge } from "./horas-restantes-badge"
import { useData } from "@/lib/data-context"
import { calcularHorasRestantes } from "@/lib/types"
import type { Mantenimiento } from "@/lib/types"

interface MantenimientosTableProps {
  mantenimientos: Mantenimiento[]
}

export function MantenimientosTable({ mantenimientos }: MantenimientosTableProps) {
  const router = useRouter()
  const { getEquipoById } = useData()

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200">
      <Table>
        <TableHeader>
          <TableRow className="bg-[#22c55e] hover:bg-[#22c55e]">
            <TableHead className="text-white font-semibold">Tipo</TableHead>
            <TableHead className="text-white font-semibold">Equipo</TableHead>
            <TableHead className="text-white font-semibold">Estado</TableHead>
            <TableHead className="text-white font-semibold">Urgencia</TableHead>
            <TableHead className="text-white font-semibold">Horas Restantes</TableHead>
            <TableHead className="text-white font-semibold text-center">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {mantenimientos.map((m) => {
            const equipo = getEquipoById(m.equipoId)
            const horasRestantes = equipo
              ? calcularHorasRestantes(equipo.horometroActual, m.horometroAlMantenimiento)
              : 0

            return (
              <TableRow
                key={m.id}
                className="cursor-pointer hover:bg-gray-50"
                onClick={() => router.push(`/mantenimientos/${m.id}`)}
              >
                <TableCell className="font-medium text-black">{m.tipo}</TableCell>
                <TableCell className="text-gray-700">{equipo?.nombre || "N/A"}</TableCell>
                <TableCell>
                  <StatusBadge estado={m.estado} />
                </TableCell>
                <TableCell>
                  <UrgenciaBadge urgencia={m.urgencia} />
                </TableCell>
                <TableCell>
                  <HorasRestantesBadge horasRestantes={horasRestantes} />
                </TableCell>
                <TableCell className="text-center">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={(e) => {
                            e.stopPropagation()
                            router.push(`/mantenimientos/${m.id}`)
                          }}
                        >
                          <Eye className="h-4 w-4 text-gray-600" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Ver detalles</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </TableCell>
              </TableRow>
            )
          })}
          {mantenimientos.length === 0 && (
            <TableRow>
              <TableCell colSpan={6} className="h-24 text-center text-gray-500">
                No hay mantenimientos registrados
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
