"use client"

import type React from "react"

import { AppLayout } from "@/components/app-layout"
import { DataProvider } from "@/lib/data-context"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <DataProvider>
      <AppLayout>{children}</AppLayout>
    </DataProvider>
  )
}
