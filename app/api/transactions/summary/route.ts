import { getTransactions, getIncomeRecords } from "@/lib/mock-db"
import type { FinancialSummary } from "@/lib/types"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const transactions = getTransactions()
    const incomeRecords = getIncomeRecords()

    // Calculate totals
    const totalIncome = transactions.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0)
    const totalSpending = Math.abs(
      transactions.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0),
    )
    const totalSavings = totalIncome - totalSpending

    // Calculate spending by category
    const spendingByCategory: Record<string, number> = {}
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        spendingByCategory[t.category] = (spendingByCategory[t.category] || 0) + Math.abs(t.amount)
      })

    // Calculate average daily spend
    const days = new Set(transactions.map((t) => t.date.toDateString())).size || 1
    const averageDailySpend = totalSpending / days

    // Calculate income variability (standard deviation of income amounts)
    const incomesOnly = incomeRecords.map((r) => r.amount)
    const avgIncome = incomesOnly.reduce((a, b) => a + b, 0) / incomesOnly.length || 1
    const variance = incomesOnly.reduce((sum, x) => sum + Math.pow(x - avgIncome, 2), 0) / incomesOnly.length
    const incomeVariability = Math.sqrt(variance)

    // Calculate monthly trends
    const monthlyData: Record<string, { income: number; spending: number }> = {}
    transactions.forEach((t) => {
      const monthKey = new Date(t.date).toLocaleString("default", { month: "short" })
      if (!monthlyData[monthKey]) monthlyData[monthKey] = { income: 0, spending: 0 }

      if (t.type === "income") {
        monthlyData[monthKey].income += t.amount
      } else {
        monthlyData[monthKey].spending += Math.abs(t.amount)
      }
    })

    const monthlyTrends = Object.entries(monthlyData).map(([month, data]) => ({
      month,
      income: data.income,
      spending: data.spending,
      savings: data.income - data.spending,
    }))

    const summary: FinancialSummary = {
      totalIncome,
      totalSpending,
      totalSavings,
      averageDailySpend,
      incomeVariability,
      spendingByCategory,
      monthlyTrends,
    }

    return NextResponse.json(summary)
  } catch (error) {
    console.error("[v0] Summary error:", error)
    return NextResponse.json({ error: "Failed to generate summary" }, { status: 500 })
  }
}
