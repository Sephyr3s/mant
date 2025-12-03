"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"
import type { Equipo, Mantenimiento } from "./types"
import { mockEquipos, mockMantenimientos } from "./data"

interface DataContextType {
  equipos: Equipo[]
  mantenimientos: Mantenimiento[]
  getEquipoById: (id: string) => Equipo | undefined
  getMantenimientoById: (id: string) => Mantenimiento | undefined
  getMantenimientosByEquipo: (equipoId: string) => Mantenimiento[]
  addEquipo: (equipo: Omit<Equipo, "id" | "createdAt">) => Equipo
  updateEquipo: (id: string, data: Partial<Equipo>) => void
  addMantenimiento: (mantenimiento: Omit<Mantenimiento, "id" | "createdAt" | "updatedAt">) => Mantenimiento
  updateMantenimiento: (id: string, data: Partial<Mantenimiento>) => void
}

const DataContext = createContext<DataContextType | undefined>(undefined)

export function DataProvider({ children }: { children: ReactNode }) {
  const [equipos, setEquipos] = useState<Equipo[]>(mockEquipos)
  const [mantenimientos, setMantenimientos] = useState<Mantenimiento[]>(mockMantenimientos)

  const getEquipoById = useCallback((id: string) => equipos.find((e) => e.id === id), [equipos])

  const getMantenimientoById = useCallback((id: string) => mantenimientos.find((m) => m.id === id), [mantenimientos])

  const getMantenimientosByEquipo = useCallback(
    (equipoId: string) => mantenimientos.filter((m) => m.equipoId === equipoId),
    [mantenimientos],
  )

  const addEquipo = useCallback((data: Omit<Equipo, "id" | "createdAt">): Equipo => {
    const newEquipo: Equipo = {
      ...data,
      id: Date.now().toString(),
      createdAt: new Date(),
    }
    setEquipos((prev) => [...prev, newEquipo])
    return newEquipo
  }, [])

  const updateEquipo = useCallback((id: string, data: Partial<Equipo>) => {
    setEquipos((prev) => prev.map((e) => (e.id === id ? { ...e, ...data } : e)))
  }, [])

  const addMantenimiento = useCallback((data: Omit<Mantenimiento, "id" | "createdAt" | "updatedAt">): Mantenimiento => {
    const newMantenimiento: Mantenimiento = {
      ...data,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    setMantenimientos((prev) => [...prev, newMantenimiento])
    return newMantenimiento
  }, [])

  const updateMantenimiento = useCallback((id: string, data: Partial<Mantenimiento>) => {
    setMantenimientos((prev) => prev.map((m) => (m.id === id ? { ...m, ...data, updatedAt: new Date() } : m)))
  }, [])

  return (
    <DataContext.Provider
      value={{
        equipos,
        mantenimientos,
        getEquipoById,
        getMantenimientoById,
        getMantenimientosByEquipo,
        addEquipo,
        updateEquipo,
        addMantenimiento,
        updateMantenimiento,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider")
  }
  return context
}
