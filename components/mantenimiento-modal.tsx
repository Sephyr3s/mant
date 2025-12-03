"use client"

import type React from "react"

import { useState, useEffect } from "react"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useData } from "@/lib/data-context"
import type { Mantenimiento, EstadoMantenimiento, UrgenciaMantenimiento, CategoriaMantenimiento } from "@/lib/types"

interface MantenimientoModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  mantenimiento?: Mantenimiento
  equipoId: string
  mode: "create" | "edit"
}

export function MantenimientoModal({ open, onOpenChange, mantenimiento, equipoId, mode }: MantenimientoModalProps) {
  const { addMantenimiento, updateMantenimiento } = useData()
  const [formData, setFormData] = useState({
    tipo: "",
    estado: "pendiente" as EstadoMantenimiento,
    urgencia: "media" as UrgenciaMantenimiento,
    prioridad: 1,
    horometroAlMantenimiento: 0,
    categoria: "preventivo" as CategoriaMantenimiento,
    periodoRecomendado: 250,
    observaciones: "",
  })

  useEffect(() => {
    if (mantenimiento && mode === "edit") {
      setFormData({
        tipo: mantenimiento.tipo,
        estado: mantenimiento.estado,
        urgencia: mantenimiento.urgencia,
        prioridad: mantenimiento.prioridad,
        horometroAlMantenimiento: mantenimiento.horometroAlMantenimiento,
        categoria: mantenimiento.categoria,
        periodoRecomendado: mantenimiento.periodoRecomendado,
        observaciones: mantenimiento.observaciones || "",
      })
    }
  }, [mantenimiento, mode])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (mode === "create") {
      addMantenimiento({
        ...formData,
        equipoId,
      })
    } else if (mantenimiento) {
      updateMantenimiento(mantenimiento.id, formData)
    }
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-black">
            {mode === "create" ? "Nuevo Mantenimiento" : "Editar Mantenimiento"}
          </DialogTitle>
          <DialogDescription>
            {mode === "create"
              ? "Registre un nuevo mantenimiento para este equipo"
              : "Modifique los datos del mantenimiento"}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="tipo">Tipo de Mantenimiento *</Label>
            <Input
              id="tipo"
              value={formData.tipo}
              onChange={(e) => setFormData((p) => ({ ...p, tipo: e.target.value }))}
              placeholder="Ej: Cambio de Aceite Motor"
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Estado *</Label>
              <Select
                value={formData.estado}
                onValueChange={(v: EstadoMantenimiento) => setFormData((p) => ({ ...p, estado: v }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pendiente">Pendiente</SelectItem>
                  <SelectItem value="en_progreso">En Progreso</SelectItem>
                  <SelectItem value="completado">Completado</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Urgencia *</Label>
              <Select
                value={formData.urgencia}
                onValueChange={(v: UrgenciaMantenimiento) => setFormData((p) => ({ ...p, urgencia: v }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="alta">
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#ef4444]" />
                      Alta
                    </span>
                  </SelectItem>
                  <SelectItem value="media">
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#eab308]" />
                      Media
                    </span>
                  </SelectItem>
                  <SelectItem value="baja">
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                      Baja
                    </span>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="prioridad">Prioridad (1-5) *</Label>
              <Input
                id="prioridad"
                type="number"
                value={formData.prioridad}
                onChange={(e) => setFormData((p) => ({ ...p, prioridad: Number(e.target.value) }))}
                min="1"
                max="5"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="horometro">Horómetro Programado *</Label>
              <Input
                id="horometro"
                type="number"
                value={formData.horometroAlMantenimiento}
                onChange={(e) =>
                  setFormData((p) => ({
                    ...p,
                    horometroAlMantenimiento: Number(e.target.value),
                  }))
                }
                min="0"
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Categoría *</Label>
              <Select
                value={formData.categoria}
                onValueChange={(v: CategoriaMantenimiento) => setFormData((p) => ({ ...p, categoria: v }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="correctivo_inmediato">Correctivo Inmediato</SelectItem>
                  <SelectItem value="preventivo">Preventivo</SelectItem>
                  <SelectItem value="predictivo">Predictivo</SelectItem>
                  <SelectItem value="programado">Programado</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="periodo">Período Recomendado (hrs)</Label>
              <Input
                id="periodo"
                type="number"
                value={formData.periodoRecomendado}
                onChange={(e) => setFormData((p) => ({ ...p, periodoRecomendado: Number(e.target.value) }))}
                min="0"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="observaciones">Observaciones</Label>
            <Textarea
              id="observaciones"
              value={formData.observaciones}
              onChange={(e) => setFormData((p) => ({ ...p, observaciones: e.target.value }))}
              placeholder="Notas adicionales sobre el mantenimiento..."
              rows={3}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" className="bg-[#22c55e] text-white hover:bg-[#16a34a]">
              {mode === "create" ? "Crear Mantenimiento" : "Guardar Cambios"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
