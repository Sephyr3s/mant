"use client"

import type React from "react"

import { useState } from "react"
import { Upload, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useData } from "@/lib/data-context"
import type { Equipo } from "@/lib/types"

interface EquipoModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  equipo?: Equipo
  mode: "create" | "edit"
}

export function EquipoModal({ open, onOpenChange, equipo, mode }: EquipoModalProps) {
  const { addEquipo, updateEquipo } = useData()
  const [formData, setFormData] = useState({
    nombre: equipo?.nombre || "",
    marca: equipo?.marca || "",
    placa: equipo?.placa || "",
    numeroInterno: equipo?.numeroInterno || "",
    horometroActual: equipo?.horometroActual || 0,
    imagen: equipo?.imagen || "",
    descripcionAdicional: equipo?.descripcionAdicional || "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (mode === "create") {
      addEquipo(formData)
    } else if (equipo) {
      updateEquipo(equipo.id, formData)
    }
    onOpenChange(false)
  }

  const handleImageUpload = () => {
    // Simular upload de imagen
    setFormData((prev) => ({
      ...prev,
      imagen: `/placeholder.svg?height=200&width=300&query=${encodeURIComponent(formData.nombre || "maquinaria pesada")}`,
    }))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-black">{mode === "create" ? "Nuevo Equipo" : "Editar Equipo"}</DialogTitle>
          <DialogDescription>
            {mode === "create" ? "Complete los datos del nuevo equipo" : "Modifique los datos del equipo"}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="nombre">Nombre *</Label>
              <Input
                id="nombre"
                value={formData.nombre}
                onChange={(e) => setFormData((p) => ({ ...p, nombre: e.target.value }))}
                placeholder="Ej: Retroexcavadora 320C"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="marca">Marca *</Label>
              <Input
                id="marca"
                value={formData.marca}
                onChange={(e) => setFormData((p) => ({ ...p, marca: e.target.value }))}
                placeholder="Ej: Caterpillar"
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="placa">Placa *</Label>
              <Input
                id="placa"
                value={formData.placa}
                onChange={(e) => setFormData((p) => ({ ...p, placa: e.target.value }))}
                placeholder="Ej: ABC-123"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="numeroInterno">Número Interno *</Label>
              <Input
                id="numeroInterno"
                value={formData.numeroInterno}
                onChange={(e) => setFormData((p) => ({ ...p, numeroInterno: e.target.value }))}
                placeholder="Ej: EQ-001"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="horometro">Horómetro Actual (horas) *</Label>
            <Input
              id="horometro"
              type="number"
              value={formData.horometroActual}
              onChange={(e) => setFormData((p) => ({ ...p, horometroActual: Number(e.target.value) }))}
              min="0"
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Imagen</Label>
            <div className="flex items-center gap-3">
              {formData.imagen ? (
                <div className="relative h-20 w-28 overflow-hidden rounded-lg border border-gray-200">
                  <img
                    src={formData.imagen || "/placeholder.svg"}
                    alt="Preview"
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setFormData((p) => ({ ...p, imagen: "" }))}
                    className="absolute right-1 top-1 rounded-full bg-black/50 p-1 text-white hover:bg-black/70"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ) : (
                <Button type="button" variant="outline" onClick={handleImageUpload} className="gap-2 bg-transparent">
                  <Upload className="h-4 w-4" />
                  Subir Imagen
                </Button>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="descripcion">Descripción Adicional</Label>
            <Textarea
              id="descripcion"
              value={formData.descripcionAdicional}
              onChange={(e) => setFormData((p) => ({ ...p, descripcionAdicional: e.target.value }))}
              placeholder="Información adicional del equipo..."
              rows={3}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-[#22c55e] text-white hover:bg-[#16a34a]">
              {mode === "create" ? "Crear Equipo" : "Guardar Cambios"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
