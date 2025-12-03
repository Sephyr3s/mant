"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Settings, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/lib/auth-context"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const { login } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    try {
      const success = await login(email, password)
      if (success) {
        router.push("/equipos")
      } else {
        setError("Credenciales inválidas. Intente con admin@empresa.com o tecnico@empresa.com")
      }
    } catch {
      setError("Error al iniciar sesión")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <Card className="w-full max-w-md border-gray-200 shadow-lg">
        <CardHeader className="space-y-4 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[#22c55e]">
            <Settings className="h-8 w-8 text-white" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold text-black">MaquiMant</CardTitle>
            <CardDescription className="text-gray-600">Sistema de Gestión de Mantenimiento</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-black">
                Correo Electrónico
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="usuario@empresa.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="border-gray-300 focus:border-[#22c55e] focus:ring-[#22c55e]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-black">
                Contraseña
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="border-gray-300 focus:border-[#22c55e] focus:ring-[#22c55e]"
              />
            </div>

            {error && <div className="rounded-lg bg-red-50 p-3 text-sm text-[#ef4444]">{error}</div>}

            <Button type="submit" className="w-full bg-[#22c55e] text-white hover:bg-[#16a34a]" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Iniciando...
                </>
              ) : (
                "Iniciar Sesión"
              )}
            </Button>
          </form>

          <div className="mt-6 rounded-lg bg-gray-100 p-4">
            <p className="mb-2 text-xs font-medium text-gray-600">Usuarios de prueba:</p>
            <div className="space-y-1 text-xs text-gray-500">
              <p>
                <span className="font-medium">Admin:</span> admin@empresa.com
              </p>
              <p>
                <span className="font-medium">Técnico:</span> tecnico@empresa.com
              </p>
              <p className="text-gray-400">(cualquier contraseña)</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
