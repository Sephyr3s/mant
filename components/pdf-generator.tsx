"use client"

import type { Mantenimiento, Equipo } from "@/lib/types"

interface PdfData {
  mantenimiento: Mantenimiento
  equipo: Equipo | undefined
}

export function generateMantenimientoPdf({ mantenimiento, equipo }: PdfData) {
  // Simular generación de PDF - en producción usaría jsPDF o similar
  const content = `
===========================================
      REPORTE DE MANTENIMIENTO
===========================================

EQUIPO: ${equipo?.nombre || "N/A"}
MARCA: ${equipo?.marca || "N/A"}
PLACA: ${equipo?.placa || "N/A"}

-------------------------------------------
DETALLES DEL MANTENIMIENTO
-------------------------------------------

Tipo: ${mantenimiento.tipo}
Categoría: ${mantenimiento.categoria.replace("_", " ").toUpperCase()}
Estado: ${mantenimiento.estado.replace("_", " ").toUpperCase()}
Urgencia: ${mantenimiento.urgencia.toUpperCase()}
Prioridad: ${mantenimiento.prioridad}

Horómetro al Mantenimiento: ${mantenimiento.horometroAlMantenimiento} hrs
Período Recomendado: ${mantenimiento.periodoRecomendado} hrs

-------------------------------------------
OBSERVACIONES
-------------------------------------------
${mantenimiento.observaciones || "Sin observaciones"}

-------------------------------------------
REGISTRO
-------------------------------------------
Fecha Creación: ${new Date(mantenimiento.createdAt).toLocaleDateString("es-ES")}
Última Actualización: ${new Date(mantenimiento.updatedAt).toLocaleDateString("es-ES")}

===========================================
      Generado por MaquiMant
===========================================
`

  // Crear y descargar archivo
  const blob = new Blob([content], { type: "text/plain" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = `mantenimiento-${mantenimiento.id}.txt`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
