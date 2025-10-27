"use client"

import { createContext, useContext, type ReactNode } from "react"

// Definimos el tipo de datos que tendrá nuestro contexto
type AppContextType = {
  appName: string
}

// Creamos el contexto
const AppContext = createContext<AppContextType | undefined>(undefined)

// Proveedor del contexto - envuelve toda la app
export function AppProvider({ children }: { children: ReactNode }) {
  const value = {
    appName: "FinanSmart",
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

// Hook personalizado para usar el contexto fácilmente
export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useApp debe usarse dentro de AppProvider")
  }
  return context
}
