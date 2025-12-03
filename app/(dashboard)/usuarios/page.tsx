"use client"

import { Users, Lock } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function UsuariosPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-black">Usuarios</h1>
        <p className="text-gray-600">Gestión de usuarios y roles</p>
      </div>

      <Card className="border-gray-200">
        <CardHeader className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
            <Lock className="h-8 w-8 text-gray-400" />
          </div>
          <CardTitle className="text-black">Próximamente</CardTitle>
          <CardDescription>La gestión de usuarios y roles estará disponible en una próxima versión</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg bg-gray-50 p-4">
            <h4 className="mb-2 font-medium text-black">Roles planificados:</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <Users className="h-4 w-4 text-[#22c55e]" />
                <strong>Admin:</strong> Crear, editar y eliminar equipos y mantenimientos
              </li>
              <li className="flex items-center gap-2">
                <Users className="h-4 w-4 text-[#eab308]" />
                <strong>Técnico:</strong> Actualizar estados de mantenimientos
              </li>
              <li className="flex items-center gap-2">
                <Users className="h-4 w-4 text-gray-400" />
                <strong>Visor:</strong> Solo lectura
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
