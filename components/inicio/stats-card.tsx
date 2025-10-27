"use client"

// COMPONENTE CON PROPS: Recibe datos y los muestra
import { useFormatCurrency } from "@/hooks/use-format-currency"

interface StatsCardProps {
  balance: number
  income: number
  expenses: number
}

export function StatsCard({ balance, income, expenses }: StatsCardProps) {
  const { formatCurrency } = useFormatCurrency()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center pb-2">
        <h2 className="text-[#E89B2C] text-3xl font-bold">FinanSmart</h2>
      </div>

      {/* Balance Card */}
      <div className="bg-[#FFF4E6] rounded-2xl p-6 shadow-lg">
        <p className="text-[#8B7355] text-lg mb-2 font-medium">Balance Total</p>
        <p className="text-[#E89B2C] text-4xl font-bold">{formatCurrency(balance)}</p>
      </div>

      {/* Income/Expense Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-[#E8F5E9] rounded-2xl p-5 shadow-lg">
          <p className="text-[#2E7D32] text-base mb-2 font-medium">Ingresos</p>
          <p className="text-[#2E7D32] text-2xl font-bold">{formatCurrency(income)}</p>
        </div>
        <div className="bg-[#FFEBEE] rounded-2xl p-5 shadow-lg">
          <p className="text-[#C62828] text-base mb-2 font-medium">Gastos</p>
          <p className="text-[#C62828] text-2xl font-bold">{formatCurrency(expenses)}</p>
        </div>
      </div>

      {/* Alert Card */}
      <div className="bg-[#FFF9E6] rounded-2xl p-5 shadow-lg">
        <p className="text-[#8B4513] font-semibold text-base leading-relaxed">
          Alerta: Presupuesto alimentación al 80%
        </p>
      </div>
    </div>
  )
}
