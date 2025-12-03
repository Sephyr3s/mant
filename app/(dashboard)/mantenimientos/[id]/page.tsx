"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Edit, FileText, MessageCircle, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge, UrgenciaBadge } from "@/components/status-badge"
import { HorasRestantesBadge } from "@/components/horas-restantes-badge"
import { MantenimientoModal } from "@/components/mantenimiento-modal"
import { generateMantenimientoPdf } from "@/components/pdf-generator"
import { useData } from "@/lib/data-context"
import { useAuth } from "@/lib/auth-context"
import { calcularHorasRestantes } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

const categoriaLabels = {
  correctivo_inmediato: "Correctivo Inmediato",
  preventivo: "Preventivo",
  predictivo: "Predictivo",
  programado: "Programado",
}

export default function MantenimientoDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const { getMantenimientoById, getEquipoById } = useData()
  const { canEdit } = useAuth()

  const mantenimientoId = params.id as string
  const mantenimiento = getMantenimientoById(mantenimientoId)
  const equipo = mantenimiento ? getEquipoById(mantenimiento.equipoId) : undefined

  const [showModal, setShowModal] = useState(false)

  if (!mantenimiento) {
    return (
      <div className="flex h-96 items-center justify-center">
        <p className="text-gray-500">Mantenimiento no encontrado</p>
      </div>
    )
  }

  const horasRestantes = equipo
    ? calcularHorasRestantes(equipo.horometroActual, mantenimiento.horometroAlMantenimiento)
    : 0

  const handleGeneratePdf = () => {
    generateMantenimientoPdf({ mantenimiento, equipo })
    toast({
      title: "PDF Generado",
      description: "El archivo se ha descargado correctamente",
    })
  }

  const handleNotify = () => {
    // Simular notificación WhatsApp
    toast({
      title: "Notificación Enviada",
      description: "Se ha notificado vía WhatsApp: 'Mantenimiento actualizado'",
    })
  }

  return (
    <div className="space-y-6">
      {/* Header con navegación */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-black">{mantenimiento.tipo}</h1>
            <p className="text-gray-600">Detalle del mantenimiento</p>
          </div>
        </div>

        {/* Acciones */}
        <div className="flex flex-wrap gap-2">
          {canEdit() && (
            <Button variant="outline" className="gap-2 bg-transparent" onClick={() => setShowModal(true)}>
              <Edit className="h-4 w-4" />
              Actualizar
            </Button>
          )}
          <Button variant="outline" className="gap-2 bg-transparent" onClick={handleGeneratePdf}>
            <FileText className="h-4 w-4" />
            Generar PDF
          </Button>
          <Button className="gap-2 bg-[#22c55e] text-white hover:bg-[#16a34a]" onClick={handleNotify}>
            <MessageCircle className="h-4 w-4" />
            Notificar
          </Button>
        </div>
      </div>

      {/* Información del equipo */}
      {equipo && (
        <Link href={`/equipos/${equipo.id}`}>
          <Card className="border-gray-200 transition-colors hover:bg-gray-50">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#22c55e]/10">
                <Truck className="h-6 w-6 text-[#22c55e]" />
              </div>
              <div>
                <p className="font-medium text-black">{equipo.nombre}</p>
                <p className="text-sm text-gray-600">
                  {equipo.marca} - {equipo.placa} - Horómetro: {equipo.horometroActual.toLocaleString()} hrs
                </p>
              </div>
            </CardContent>
          </Card>
        </Link>
      )}

      {/* Detalles del mantenimiento */}
      <Card className="border-gray-200">
        <CardHeader>
          <CardTitle className="text-black">Información del Mantenimiento</CardTitle>
          <CardDescription>Datos completos del mantenimiento programado</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Badges de estado */}
          <div className="flex flex-wrap gap-3">
            <StatusBadge estado={mantenimiento.estado} />
            <UrgenciaBadge urgencia={mantenimiento.urgencia} />
            <HorasRestantesBadge horasRestantes={horasRestantes} />
          </div>

          {/* Grid de datos */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <Label className="text-xs text-gray-500">Tipo</Label>
              <p className="font-medium text-black">{mantenimiento.tipo}</p>
            </div>
            <div>
              <Label className="text-xs text-gray-500">Categoría</Label>
              <p className="font-medium text-black">{categoriaLabels[mantenimiento.categoria]}</p>
            </div>
            <div>
              <Label className="text-xs text-gray-500">Prioridad</Label>
              <p className="font-medium text-black">{mantenimiento.prioridad}</p>
            </div>
            <div>
              <Label className="text-xs text-gray-500">Horómetro Programado</Label>
              <p className="font-medium text-black">{mantenimiento.horometroAlMantenimiento.toLocaleString()} hrs</p>
            </div>
            <div>
              <Label className="text-xs text-gray-500">Período Recomendado</Label>
              <p className="font-medium text-black">{mantenimiento.periodoRecomendado} hrs</p>
            </div>
            <div>
              <Label className="text-xs text-gray-500">Horas Restantes</Label>
              <p className="font-medium text-black">{horasRestantes} hrs</p>
            </div>
          </div>

          {/* Observaciones */}
          <div>
            <Label className="text-xs text-gray-500">Observaciones</Label>
            <div className="mt-1 rounded-lg bg-gray-50 p-4">
              <p className="whitespace-pre-wrap text-sm text-gray-700">
                {mantenimiento.observaciones || "Sin observaciones"}
              </p>
            </div>
          </div>

          {/* Fechas */}
          <div className="flex flex-wrap gap-6 border-t border-gray-200 pt-4 text-sm text-gray-500">
            <div>
              <span className="font-medium">Creado:</span>{" "}
              {new Date(mantenimiento.createdAt).toLocaleDateString("es-ES", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </div>
            <div>
              <span className="font-medium">Actualizado:</span>{" "}
              {new Date(mantenimiento.updatedAt).toLocaleDateString("es-ES", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Modal de edición */}
      <MantenimientoModal
        open={showModal}
        onOpenChange={setShowModal}
        mantenimiento={mantenimiento}
        equipoId={mantenimiento.equipoId}
        mode="edit"
      />
    </div>
  )
}
