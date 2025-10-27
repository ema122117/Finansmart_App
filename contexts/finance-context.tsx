"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

// CONTEXTO GLOBAL: Define los tipos de datos que vamos a manejar
interface FinanceData {
  balance: number
  income: number
  expenses: number
  budgets: Budget[]
}

interface Budget {
  id: string
  category: string
  spent: number
  limit: number
  alertThreshold: number
}

// CONTEXTO: Crea el contexto con los datos y funciones que compartiremos
interface FinanceContextType {
  financeData: FinanceData
  updateBalance: (income: number, expenses: number) => void
  getBudgetAlert: (budgetId: string) => string | null
}

// Crea el contexto con un valor inicial undefined
const FinanceContext = createContext<FinanceContextType | undefined>(undefined)

// PROVIDER: Componente que envuelve la app y provee los datos
export function FinanceProvider({ children }: { children: ReactNode }) {
  // Estado global de las finanzas
  const [financeData, setFinanceData] = useState<FinanceData>({
    balance: 2450000,
    income: 3200000,
    expenses: 750000,
    budgets: [
      {
        id: "1",
        category: "Alimentación",
        spent: 450000,
        limit: 500000,
        alertThreshold: 80,
      },
      {
        id: "2",
        category: "Transporte",
        spent: 250000,
        limit: 300000,
        alertThreshold: 80,
      },
      {
        id: "3",
        category: "Entretenimiento",
        spent: 80000,
        limit: 200000,
        alertThreshold: 80,
      },
    ],
  })

  // Función para actualizar el balance
  const updateBalance = (income: number, expenses: number) => {
    setFinanceData((prev) => ({
      ...prev,
      income,
      expenses,
      balance: income - expenses,
    }))
  }

  // Función para obtener alertas de presupuesto
  const getBudgetAlert = (budgetId: string): string | null => {
    const budget = financeData.budgets.find((b) => b.id === budgetId)
    if (!budget) return null

    const percentage = (budget.spent / budget.limit) * 100
    if (percentage >= budget.alertThreshold) {
      return `Alerta: ${Math.round(percentage)}% usado`
    }
    return null
  }

  return (
    <FinanceContext.Provider value={{ financeData, updateBalance, getBudgetAlert }}>{children}</FinanceContext.Provider>
  )
}

// HOOK PERSONALIZADO: Facilita el acceso al contexto
export function useFinance() {
  const context = useContext(FinanceContext)
  if (context === undefined) {
    throw new Error("useFinance debe usarse dentro de un FinanceProvider")
  }
  return context
}
