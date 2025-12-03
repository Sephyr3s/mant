"use client"

import { useSearchParams } from "next/navigation"
import { Filter, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MantenimientosTable } from "@/components/mantenimientos-table"
import { useData } from "@/lib/data-context"
import Link from "next/link"

export default function MantenimientosPage() {
  const searchParams = useSearchParams()
  const equipoFilter = searchParams.get("equipo")

  const { mantenimientos, getEquipoById } = useData()

  const filteredMantenimientos = equipoFilter
    ? mantenimientos.filter((m) => m.equipoId === equipoFilter)
    : mantenimientos

  const equipoFiltrado = equipoFilter ? getEquipoById(equipoFilter) : null

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-black">Mantenimientos</h1>
          <p className="text-gray-600">{filteredMantenimientos.length} mantenimiento(s) registrado(s)</p>
        </div>

        {/* Filtro activo */}
        {equipoFiltrado && (
          <div className="flex items-center gap-2 rounded-lg bg-[#22c55e]/10 px-3 py-2">
            <Filter className="h-4 w-4 text-[#22c55e]" />
            <span className="text-sm text-[#22c55e]">
              Filtrado por: <strong>{equipoFiltrado.nombre}</strong>
            </span>
            <Link href="/mantenimientos">
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <X className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        )}
      </div>

      {/* Tabla de mantenimientos */}
      <MantenimientosTable mantenimientos={filteredMantenimientos} />
    </div>
  )
}
