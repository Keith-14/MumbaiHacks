export interface Transaction {
  id: string
  merchant: string
  category: string
  amount: number
  date: Date
  type: "expense" | "income"
  description?: string
  userId?: string
}

export interface IncomeRecord {
  id: string
  source: string
  amount: number
  date: Date
  frequency: "one-time" | "weekly" | "bi-weekly" | "monthly"
  userId?: string
}

export interface SavingsRule {
  id: string
  name: string
  triggerAmount: number
  targetAmount: number
  frequency: string
  active: boolean
  userId?: string
}

export interface FinancialSummary {
  totalIncome: number
  totalSpending: number
  totalSavings: number
  averageDailySpend: number
  incomeVariability: number
  spendingByCategory: Record<string, number>
  monthlyTrends: Array<{
    month: string
    income: number
    spending: number
    savings: number
  }>
}

export interface CsvRow {
  date: string
  merchant: string
  category: string
  amount: string
  type: "income" | "expense"
  description?: string
}
