"use client"

// COMPONENTE CON PROPS: Muestra una tarjeta de presupuesto
import { useFormatCurrency } from "@/hooks/use-format-currency"
import { useBudgetPercentage } from "@/hooks/use-budget-percentage"

interface BudgetCardProps {
  category: string
  spent: number
  limit: number
  alert?: string | null
}

export function BudgetCard({ category, spent, limit, alert }: BudgetCardProps) {
  const { formatCurrency } = useFormatCurrency()
  const { calculatePercentage, getProgressColor } = useBudgetPercentage()

  const percentage = calculatePercentage(spent, limit)
  const progressColor = getProgressColor(percentage)

  return (
    <div className="bg-[#FEFBEC] rounded-2xl p-5">
      <div className="flex justify-between items-center mb-3">
        <span className="text-gray-800 font-medium">{category}</span>
        <span className={`text-sm ${alert ? "text-[#E89B2C] font-semibold" : "text-gray-600"}`}>
          {formatCurrency(spent)}/{formatCurrency(limit)}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
        <div className="h-2 rounded-full" style={{ width: `${percentage}%`, backgroundColor: progressColor }} />
      </div>
      {alert && <p className="text-[#E89B2C] text-sm font-medium">{alert}</p>}
    </div>
  )
}
