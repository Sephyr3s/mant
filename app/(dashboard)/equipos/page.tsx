"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EquiposTable } from "@/components/equipos-table"
import { EquipoModal } from "@/components/equipo-modal"
import { useAuth } from "@/lib/auth-context"

export default function EquiposPage() {
  const [showModal, setShowModal] = useState(false)
  const { canCreate } = useAuth()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-black">Equipos</h1>
          <p className="text-gray-600">Gestiona tu flota de maquinaria pesada</p>
        </div>
      </div>

      {/* Tabla de equipos */}
      <EquiposTable />

      {/* Botón flotante para crear */}
      {canCreate() && (
        <Button
          onClick={() => setShowModal(true)}
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-[#22c55e] p-0 shadow-lg hover:bg-[#16a34a]"
          aria-label="Nuevo equipo"
        >
          <Plus className="h-6 w-6" />
        </Button>
      )}

      {/* Modal de creación */}
      <EquipoModal open={showModal} onOpenChange={setShowModal} mode="create" />
    </div>
  )
}
