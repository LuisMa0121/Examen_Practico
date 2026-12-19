// Regla del proyecto: porcentaje del presupuesto de horas usado por las sesiones.
export const minutesUsed = sessions => sessions.reduce((n, s) => n + s.minutes, 0)
export const usedPercent = (minutes, budgetHours) => Math.round(100 * minutes / (60 * budgetHours))
export const isOverBudget = (minutes, budgetHours) => usedPercent(minutes, budgetHours) > 100
