"use client"

import { useRouter } from "next/navigation"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { AlertBadge } from "./alert-badge"
import { useData } from "@/lib/data-context"
import { getAlertaEquipo } from "@/lib/types"

export function EquiposTable() {
  const router = useRouter()
  const { equipos, mantenimientos } = useData()

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200">
      <Table>
        <TableHeader>
          <TableRow className="bg-[#22c55e] hover:bg-[#22c55e]">
            <TableHead className="text-white font-semibold">Nombre</TableHead>
            <TableHead className="text-white font-semibold">Horómetro Actual</TableHead>
            <TableHead className="text-white font-semibold text-center">Alerta</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {equipos.map((equipo) => {
            const alerta = getAlertaEquipo(equipo, mantenimientos)
            return (
              <TableRow
                key={equipo.id}
                className="cursor-pointer hover:bg-gray-50"
                onClick={() => router.push(`/equipos/${equipo.id}`)}
              >
                <TableCell className="font-medium text-black">{equipo.nombre}</TableCell>
                <TableCell className="text-gray-700">{equipo.horometroActual.toLocaleString()} hrs</TableCell>
                <TableCell className="text-center">
                  <div className="flex justify-center">
                    <AlertBadge type={alerta} />
                  </div>
                </TableCell>
              </TableRow>
            )
          })}
          {equipos.length === 0 && (
            <TableRow>
              <TableCell colSpan={3} className="h-24 text-center text-gray-500">
                No hay equipos registrados
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
