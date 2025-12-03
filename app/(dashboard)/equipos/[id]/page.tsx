"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Plus, Save, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { StatusBadge, UrgenciaBadge } from "@/components/status-badge"
import { HorasRestantesBadge } from "@/components/horas-restantes-badge"
import { MantenimientoModal } from "@/components/mantenimiento-modal"
import { useData } from "@/lib/data-context"
import { useAuth } from "@/lib/auth-context"
import { calcularHorasRestantes } from "@/lib/types"

export default function EquipoDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { getEquipoById, getMantenimientosByEquipo, updateEquipo } = useData()
  const { canCreate, canEdit } = useAuth()

  const equipoId = params.id as string
  const equipo = getEquipoById(equipoId)
  const mantenimientos = getMantenimientosByEquipo(equipoId)

  const [showModal, setShowModal] = useState(false)
  const [horometro, setHorometro] = useState(equipo?.horometroActual || 0)
  const [isSaving, setIsSaving] = useState(false)

  if (!equipo) {
    return (
      <div className="flex h-96 items-center justify-center">
        <p className="text-gray-500">Equipo no encontrado</p>
      </div>
    )
  }

  const handleUpdateHorometro = () => {
    setIsSaving(true)
    updateEquipo(equipo.id, { horometroActual: horometro })
    setTimeout(() => setIsSaving(false), 500)
  }

  return (
    <div className="space-y-6">
      {/* Header con navegación */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-black">{equipo.nombre}</h1>
          <p className="text-gray-600">
            {equipo.marca} - {equipo.placa}
          </p>
        </div>
      </div>

      {/* Card de detalles */}
      <Card className="border-gray-200">
        <CardHeader>
          <CardTitle className="text-black">Información del Equipo</CardTitle>
          <CardDescription>Datos generales y horómetro actual</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Imagen */}
            {equipo.imagen && (
              <div className="overflow-hidden rounded-lg border border-gray-200">
                <img
                  src={equipo.imagen || "/placeholder.svg"}
                  alt={equipo.nombre}
                  className="h-48 w-full object-cover"
                />
              </div>
            )}

            {/* Datos */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs text-gray-500">Marca</Label>
                  <p className="font-medium text-black">{equipo.marca}</p>
                </div>
                <div>
                  <Label className="text-xs text-gray-500">Placa</Label>
                  <p className="font-medium text-black">{equipo.placa}</p>
                </div>
                <div>
                  <Label className="text-xs text-gray-500">Número Interno</Label>
                  <p className="font-medium text-black">{equipo.numeroInterno}</p>
                </div>
                <div>
                  <Label className="text-xs text-gray-500">Registrado</Label>
                  <p className="font-medium text-black">{new Date(equipo.createdAt).toLocaleDateString("es-ES")}</p>
                </div>
              </div>

              {equipo.descripcionAdicional && (
                <div>
                  <Label className="text-xs text-gray-500">Descripción</Label>
                  <p className="text-sm text-gray-700">{equipo.descripcionAdicional}</p>
                </div>
              )}
            </div>
          </div>

          {/* Actualizar horómetro */}
          {canEdit() && (
            <div className="rounded-lg bg-gray-50 p-4">
              <Label className="text-sm font-medium text-black">Horómetro Actual (actualización diaria)</Label>
              <div className="mt-2 flex items-center gap-3">
                <Input
                  type="number"
                  value={horometro}
                  onChange={(e) => setHorometro(Number(e.target.value))}
                  className="max-w-[180px]"
                  min="0"
                />
                <span className="text-sm text-gray-500">horas</span>
                <Button
                  onClick={handleUpdateHorometro}
                  disabled={isSaving}
                  className="gap-2 bg-[#22c55e] text-white hover:bg-[#16a34a]"
                >
                  <Save className="h-4 w-4" />
                  {isSaving ? "Guardando..." : "Guardar"}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Mantenimientos asociados */}
      <Card className="border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-black">Mantenimientos Asociados</CardTitle>
            <CardDescription>{mantenimientos.length} mantenimiento(s) registrado(s)</CardDescription>
          </div>
          <div className="flex gap-2">
            <Link href={`/mantenimientos?equipo=${equipo.id}`}>
              <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                <ExternalLink className="h-4 w-4" />
                Ver Todos
              </Button>
            </Link>
            {canCreate() && (
              <Button
                size="sm"
                className="gap-2 bg-[#22c55e] text-white hover:bg-[#16a34a]"
                onClick={() => setShowModal(true)}
              >
                <Plus className="h-4 w-4" />
                Nuevo
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {mantenimientos.length > 0 ? (
            <div className="overflow-hidden rounded-lg border border-gray-200">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#22c55e] hover:bg-[#22c55e]">
                    <TableHead className="text-white font-semibold">Tipo</TableHead>
                    <TableHead className="text-white font-semibold">Estado</TableHead>
                    <TableHead className="text-white font-semibold">Urgencia</TableHead>
                    <TableHead className="text-white font-semibold">Horas Restantes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mantenimientos.slice(0, 5).map((m) => {
                    const horasRestantes = calcularHorasRestantes(equipo.horometroActual, m.horometroAlMantenimiento)
                    return (
                      <TableRow
                        key={m.id}
                        className="cursor-pointer hover:bg-gray-50"
                        onClick={() => router.push(`/mantenimientos/${m.id}`)}
                      >
                        <TableCell className="font-medium text-black">{m.tipo}</TableCell>
                        <TableCell>
                          <StatusBadge estado={m.estado} />
                        </TableCell>
                        <TableCell>
                          <UrgenciaBadge urgencia={m.urgencia} />
                        </TableCell>
                        <TableCell>
                          <HorasRestantesBadge horasRestantes={horasRestantes} />
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="flex h-32 items-center justify-center rounded-lg border border-dashed border-gray-300 bg-gray-50">
              <p className="text-sm text-gray-500">No hay mantenimientos registrados</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Modal de mantenimiento */}
      <MantenimientoModal open={showModal} onOpenChange={setShowModal} equipoId={equipo.id} mode="create" />
    </div>
  )
}
