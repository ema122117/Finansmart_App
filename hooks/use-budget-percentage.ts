// HOOK PERSONALIZADO: Calcula el porcentaje de uso de un presupuesto
export function useBudgetPercentage() {
  const calculatePercentage = (spent: number, limit: number): number => {
    if (limit === 0) return 0
    return Math.round((spent / limit) * 100)
  }

  const getProgressColor = (percentage: number): string => {
    if (percentage >= 80) return "#E89B2C" // Naranja para alerta
    return "#0A0A0A" // Negro para normal
  }

  return { calculatePercentage, getProgressColor }
}
